'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Participant {
  deptName: string;
  position: string;
  name: string;
  period: string;
  contribution: string;
}

interface EvidenceDocument {
  no: number;
  title: string;
  fileName: string;
  file?: File;
}

interface Agenda {
  id: number;
  dept_name: string;
  overview: string;
  decision_number: string;
  participants: string | Participant[];
  evidence_documents: string | EvidenceDocument[];
  status: 'pending' | 'approved' | 'rejected';
  admin_comment: string;
  created_at: string;
  support_grade?: 'S' | 'A' | 'B' | 'C' | 'D';
  activity_start_date?: string;
  activity_end_date?: string;
  uploaded_files?: string;
}

export default function BonusAgendaPage() {
  const router = useRouter();
  const [session, setSession] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [agendas, setAgendas] = useState<Agenda[]>([]);
  const [settings, setSettings] = useState<any>(null);
  const [isWithinPeriod, setIsWithinPeriod] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingAgenda, setEditingAgenda] = useState<Agenda | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);
  const [isPeriodChecked, setIsPeriodChecked] = useState(false);

  // 폼 데이터
  const [deptName, setDeptName] = useState('');
  const [overview, setOverview] = useState('');
  const [decisionNumber, setDecisionNumber] = useState('');
  const [supportGrade, setSupportGrade] = useState<'S' | 'A' | 'B' | 'C' | 'D'>('C');
  const [activityStartDate, setActivityStartDate] = useState('');
  const [activityEndDate, setActivityEndDate] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([
    { deptName: '', position: '', name: '', period: '', contribution: '' }
  ]);
  const [evidenceDocuments, setEvidenceDocuments] = useState<EvidenceDocument[]>([
    { no: 1, title: '', fileName: '' }
  ]);

  // 성과금 계산 함수
  const calculateBonus = (position: string, grade: 'S' | 'A' | 'B' | 'C' | 'D', months: number) => {
    const bonusTable: Record<'S' | 'A' | 'B' | 'C' | 'D', { committee: number, staff: number }> = {
      'S': { committee: 400000, staff: 200000 },
      'A': { committee: 350000, staff: 200000 },
      'B': { committee: 300000, staff: 100000 },
      'C': { committee: 200000, staff: 100000 },
      'D': { committee: 100000, staff: 100000 },
    };

    const isCommittee = position === '위원/간사';
    const monthlyAmount = isCommittee ? bonusTable[grade].committee : bonusTable[grade].staff;
    const maxMonths = Math.min(months, 5);
    
    return monthlyAmount * maxMonths;
  };

  const calculateMonths = () => {
    if (!activityStartDate || !activityEndDate) return 0;
    const start = new Date(activityStartDate);
    const end = new Date(activityEndDate);
    
    // 실제 일수 계산 (시작일과 종료일 포함)
    const diffTime = end.getTime() - start.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    
    // 일수를 월 단위로 변환 (30일 기준)
    // 1~30일: 1개월, 31~60일: 2개월, 61~90일: 3개월, 91~120일: 4개월, 121일~: 5개월
    const months = Math.ceil(diffDays / 30);
    
    return Math.min(months, 5);
  };

  const calculateTotalBonus = () => {
    const months = calculateMonths();
    if (months === 0) return 0;
    
    return participants.reduce((total, participant) => {
      if (!participant.position) return total;
      return total + calculateBonus(participant.position, supportGrade, months);
    }, 0);
  };

  useEffect(() => {
    const init = async () => {
      await checkSession();
      await checkSubmissionPeriod();
    };
    init();
  }, []);

  useEffect(() => {
    if (session && isPeriodChecked && !hasLoaded) {
      loadAgendas();
      setHasLoaded(true);
    }
  }, [session, isPeriodChecked]);

  const checkSession = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();

      if (!data.authenticated) {
        alert('로그인이 필요합니다.');
        router.push('/');
        return;
      }

      setSession(data.session);
      setIsAdmin(data.session.role === 'admin');
      setDeptName(data.session.deptName || '');
    } catch (error) {
      console.error('Session check error:', error);
    }
  };

  const checkSubmissionPeriod = async () => {
    try {
      const res = await fetch('/api/bonus-agenda/settings');
      const data = await res.json();

      if (!data.error) {
        setSettings(data);

        if (data.submissionStartDate && data.submissionEndDate) {
          const now = new Date();
          const start = new Date(data.submissionStartDate);
          const end = new Date(data.submissionEndDate);
          end.setHours(23, 59, 59, 999);

          setIsWithinPeriod(now >= start && now <= end);
        }
      }

      setIsPeriodChecked(true);
    } catch (error) {
      setIsPeriodChecked(true);
    }
  };

  const loadAgendas = async () => {
    try {
      console.log('Loading agendas...');
      const res = await fetch('/api/bonus-agenda');
      const data = await res.json();
      console.log('Loaded agendas:', data);
      
      if (!data.error && Array.isArray(data)) {
        setAgendas(data);
        console.log('Agendas set:', data.length);
      } else {
        console.log('No agendas or error:', data);
        setAgendas([]);
      }
    } catch (error) {
      console.error('Load agendas error:', error);
      setAgendas([]);
    }
  };

  const addParticipant = () => {
    setParticipants([...participants, {
      deptName: '',
      position: '',
      name: '',
      period: '',
      contribution: ''
    }]);
  };

  const removeParticipant = (index: number) => {
    setParticipants(participants.filter((_, i) => i !== index));
  };

  const updateParticipant = (index: number, field: keyof Participant, value: string) => {
    const updated = [...participants];
    updated[index][field] = value;
    setParticipants(updated);
  };

  const addEvidenceDocument = () => {
    const nextNo = evidenceDocuments.length > 0 
      ? Math.max(...evidenceDocuments.map(d => d.no)) + 1 
      : 1;
    setEvidenceDocuments([...evidenceDocuments, {
      no: nextNo,
      title: '',
      fileName: ''
    }]);
  };

  const removeEvidenceDocument = (index: number) => {
    setEvidenceDocuments(evidenceDocuments.filter((_, i) => i !== index));
  };

  const updateEvidenceDocument = (index: number, field: keyof EvidenceDocument, value: string | number | File) => {
    const updated = [...evidenceDocuments];
    if (field === 'file' && value instanceof File) {
      updated[index].file = value;
      updated[index].fileName = value.name;
    } else {
      updated[index][field] = value as never;
    }
    setEvidenceDocuments(updated);
  };

  const openModal = (agenda?: Agenda) => {
    if (agenda) {
      setEditingAgenda(agenda);
      setDeptName(agenda.dept_name);
      setOverview(agenda.overview);
      setDecisionNumber(agenda.decision_number || '');
      setSupportGrade(agenda.support_grade || 'C');
      setActivityStartDate(agenda.activity_start_date || '');
      setActivityEndDate(agenda.activity_end_date || '');
      
      const parsedParticipants = typeof agenda.participants === 'string' 
        ? JSON.parse(agenda.participants) 
        : agenda.participants;
      setParticipants(parsedParticipants);
      
      const parsedDocuments = typeof agenda.evidence_documents === 'string' 
        ? JSON.parse(agenda.evidence_documents) 
        : agenda.evidence_documents;
      setEvidenceDocuments(parsedDocuments);
    } else {
      resetForm();
      setEditingAgenda(null);
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
    setEditingAgenda(null);
  };

  const resetForm = () => {
    setDeptName(session?.deptName || '');
    setOverview('');
    setDecisionNumber('');
    setSupportGrade('C');
    setActivityStartDate('');
    setActivityEndDate('');
    setUploadedFiles([]);
    setParticipants([{ deptName: '', position: '', name: '', period: '', contribution: '' }]);
    setEvidenceDocuments([{ no: 1, title: '', fileName: '' }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!overview.trim()) {
      alert('성과 개요를 입력해주세요.');
      return;
    }

    if (activityStartDate && activityEndDate) {
      const startDate = new Date(activityStartDate);
      const endDate = new Date(activityEndDate);
      
      // 실제 일수 계산
      const diffTime = endDate.getTime() - startDate.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      const months = Math.ceil(diffDays / 30);
      
      if (months > 5) {
        alert('활동기간은 최대 5개월(150일)까지만 인정됩니다.');
        return;
      }
      
      if (startDate > endDate) {
        alert('활동 시작일은 종료일보다 빠를 수 없습니다.');
        return;
      }
    }

    try {
      const method = editingAgenda ? 'PUT' : 'POST';
      
      const evidenceDocsWithFiles = evidenceDocuments.map(doc => ({
        no: doc.no,
        title: doc.title,
        fileName: doc.file ? doc.file.name : doc.fileName,
      }));
      
      const allFiles = [
        ...uploadedFiles.map(f => ({ name: f.name, size: f.size })),
        ...evidenceDocuments.filter(d => d.file).map(d => ({ 
          name: d.file!.name, 
          size: d.file!.size
        }))
      ];

      const body: any = {
        deptName,
        overview,
        decisionNumber,
        supportGrade,
        activityStartDate,
        activityEndDate,
        uploadedFiles: allFiles.map(f => `${f.name} (${(f.size / 1024).toFixed(1)} KB)`).join(', '),
        year: new Date().getFullYear(),
        participants,
        evidenceDocuments: evidenceDocsWithFiles
      };

      if (editingAgenda) {
        body.id = editingAgenda.id;
      }

      const res = await fetch('/api/bonus-agenda', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message);
        closeModal();
        await loadAgendas();
      } else {
        alert(data.error || '오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Submit error:', error);
      alert('안건 제출 중 오류가 발생했습니다.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('정말 삭제하시겠습니까?')) return;

    try {
      const res = await fetch('/api/bonus-agenda', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message);
        await loadAgendas();
      } else {
        alert(data.error || '오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-gray-200 text-gray-800 border border-gray-400',
      approved: 'bg-gray-800 text-white border border-gray-900',
      rejected: 'bg-gray-600 text-white border border-gray-700'
    };
    const labels = {
      pending: '⏳ 대기중',
      approved: '✅ 승인',
      rejected: '❌ 거절'
    };
    return (
      <span className={`px-4 py-2 rounded-full text-sm font-bold ${badges[status as keyof typeof badges]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  if (!session || !isPeriodChecked) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">로딩 중...</div>
      </div>
    );
  }

  const canSubmit = isAdmin || isWithinPeriod;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="bg-gray-800 text-white rounded-lg p-2">
                <span className="text-2xl">🏆</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">성과상여금심의위원회</h1>
                <p className="text-xs text-gray-500">Performance Bonus Committee</p>
              </div>
            </Link>
            
            <nav className="flex items-center gap-4">
              <Link href="/bonus-agenda" className="text-gray-900 font-semibold px-4 py-2 rounded-lg bg-gray-100">
                안건 관리
              </Link>
              {isAdmin && (
                <Link href="/bonus-agenda/admin" className="text-gray-600 hover:text-gray-900 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition-all">
                  관리자 페이지
                </Link>
              )}
              {session && (
                <div className="text-sm text-gray-600 border-l pl-4">
                  <span className="font-semibold">{session.deptName}</span>
                  {isAdmin && <span className="ml-2 px-2 py-1 bg-gray-800 text-white rounded text-xs">관리자</span>}
                </div>
              )}
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-7xl">
        <div className="mb-8 bg-white rounded-lg shadow-sm p-8 border border-gray-300">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="bg-gray-800 text-white rounded-lg w-14 h-14 flex items-center justify-center text-3xl">
                📋
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  안건 제출 및 관리
                </h1>
                <p className="text-gray-600 text-sm mt-1">
                  {settings?.submissionStartDate && settings?.submissionEndDate ? (
                    <>
                      <span className="font-medium">📅 제출 기간:</span> {new Date(settings.submissionStartDate).toLocaleDateString('ko-KR')} ~ {new Date(settings.submissionEndDate).toLocaleDateString('ko-KR')}
                    </>
                  ) : (
                    '제출 기간이 설정되지 않았습니다'
                  )}
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {!isWithinPeriod && !isAdmin ? (
                <span className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm font-bold border border-gray-300">
                  ⏸️ 제출 기간 아님
                </span>
              ) : isWithinPeriod ? (
                <span className="px-4 py-2 bg-gray-800 text-white rounded-full text-sm font-bold">
                  ✅ 제출 가능
                </span>
              ) : null}
            </div>
          </div>

          <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
            {canSubmit && (
              <button
                onClick={() => openModal()}
                className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition-all duration-200 shadow-sm hover:shadow-md flex items-center gap-2 font-bold"
              >
                <span>✨</span> 새 안건 제출하기
              </button>
            )}
            {!canSubmit && !isAdmin && (
              <div className="text-gray-500 italic flex items-center gap-2">
                <span>ℹ️</span> 현재 제출 기간이 아닙니다
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-900">📝 제출한 안건 목록</h2>
              <span className="bg-gray-800 text-white px-4 py-1 rounded-full text-sm font-bold">
                총 {agendas.length}건
              </span>
            </div>
          </div>
          
          {agendas.length === 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-16 text-center border border-gray-300">
              <div className="text-7xl mb-6">📭</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">제출한 안건이 없습니다</h3>
              <p className="text-gray-500 text-lg mb-6">위의 "새 안건 제출하기" 버튼을 클릭하여 첫 번째 안건을 작성해보세요.</p>
              {canSubmit && (
                <button
                  onClick={() => openModal()}
                  className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition-all duration-200 shadow-sm font-bold inline-flex items-center gap-2"
                >
                  <span>✨</span> 안건 제출하기
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-6">
              {agendas.map((agenda) => (
                <div key={agenda.id} className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-gray-300">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-gray-800 rounded-lg p-4 mt-1">
                        <span className="text-3xl">🏢</span>
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-2">{agenda.dept_name}</h3>
                        <p className="text-sm text-gray-500 flex items-center gap-2">
                          <span>📅</span> 
                          <span className="font-medium">제출일:</span>
                          {new Date(agenda.created_at).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric' })}
                        </p>
                      </div>
                    </div>
                    <div>{getStatusBadge(agenda.status)}</div>
                  </div>
                  
                  <div className="mb-4 bg-gray-50 p-5 rounded-lg border border-gray-200">
                    <p className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                      <span>💡</span> 성과 개요
                    </p>
                    <p className="text-gray-700 whitespace-pre-wrap leading-relaxed">{agenda.overview}</p>
                  </div>

                  {agenda.support_grade && (
                    <div className="mb-4 bg-gray-800 text-white p-4 rounded-lg">
                      <p className="font-bold mb-2 flex items-center gap-2">
                        <span>💰</span> 지원 등급: {agenda.support_grade}
                      </p>
                      <p className="text-sm text-gray-200">
                        {agenda.support_grade === 'S' && '대학평가, 재정지원사업 (30억 이상)'}
                        {agenda.support_grade === 'A' && '대학자체평가, 재정지원사업 (20억 이상)'}
                        {agenda.support_grade === 'B' && '재정지원사업 (10억 이상)'}
                        {agenda.support_grade === 'C' && '학과인증평가, AAA평가, 재정지원사업 (3억 이상)'}
                        {agenda.support_grade === 'D' && '기타 대학 발전 사업 (3억 미만)'}
                      </p>
                    </div>
                  )}

                  {agenda.activity_start_date && agenda.activity_end_date && (
                    <div className="mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <p className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <span>📅</span> 활동 기간
                      </p>
                      <p className="text-gray-700">
                        {new Date(agenda.activity_start_date).toLocaleDateString('ko-KR')} ~ {new Date(agenda.activity_end_date).toLocaleDateString('ko-KR')}
                      </p>
                    </div>
                  )}

                  {agenda.decision_number && (
                    <div className="mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <p className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <span>🔢</span> 사업결의번호
                      </p>
                      <p className="text-gray-700 font-mono text-lg">{agenda.decision_number}</p>
                    </div>
                  )}

                  {agenda.uploaded_files && (
                    <div className="mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
                      <p className="font-bold text-gray-900 mb-2 flex items-center gap-2">
                        <span>📎</span> 첨부 파일
                      </p>
                      <p className="text-gray-700 text-sm">{agenda.uploaded_files}</p>
                    </div>
                  )}

                  {agenda.admin_comment && (
                    <div className="mb-4 bg-gray-100 p-5 rounded-lg border-l-4 border-gray-800">
                      <p className="font-bold text-gray-900 mb-3 flex items-center gap-2 text-lg">
                        <span>💬</span> 관리자 의견
                      </p>
                      <p className="text-gray-700 leading-relaxed">{agenda.admin_comment}</p>
                    </div>
                  )}

                  {agenda.status === 'pending' && (
                    <div className="flex gap-3 mt-6 pt-4 border-t border-gray-200">
                      <button
                        onClick={() => openModal(agenda)}
                        className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition-all duration-200 flex items-center gap-2 font-bold shadow-sm"
                      >
                        <span>✏️</span> 수정
                      </button>
                      <button
                        onClick={() => handleDelete(agenda.id)}
                        className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-all duration-200 flex items-center gap-2 font-bold shadow-sm"
                      >
                        <span>🗑️</span> 삭제
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 overflow-y-auto backdrop-blur-sm">
          <div className="bg-white rounded-lg max-w-4xl w-full my-8 shadow-2xl border border-gray-300">
            <div className="bg-gray-800 p-6 rounded-t-lg">
              <h2 className="text-2xl font-bold text-white flex items-center gap-2">
                <span>{editingAgenda ? '✏️' : '✨'}</span>
                {editingAgenda ? '안건 수정' : '안건 제출'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
              <div>
                <label className="block font-semibold mb-2 text-gray-900 flex items-center gap-2">
                  <span>🏢</span> 부서명
                </label>
                <input
                  type="text"
                  value={deptName}
                  onChange={(e) => setDeptName(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-gray-900 flex items-center gap-2">
                  <span>💡</span> 성과 개요
                </label>
                <textarea
                  value={overview}
                  onChange={(e) => setOverview(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 h-32 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all"
                  required
                  placeholder="성과에 대한 상세한 설명을 입력해주세요..."
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-gray-900 flex items-center gap-2">
                  <span>🔢</span> 사업결의번호 <span className="text-sm text-gray-500 font-normal">(선택)</span>
                </label>
                <input
                  type="text"
                  value={decisionNumber}
                  onChange={(e) => setDecisionNumber(e.target.value)}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all"
                  placeholder="예: 행정23-01-22. 0000사업 시행 TF구성"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2 text-gray-900 flex items-center gap-2">
                  <span>💰</span> 지원 등급
                </label>
                <select
                  value={supportGrade}
                  onChange={(e) => setSupportGrade(e.target.value as 'S' | 'A' | 'B' | 'C' | 'D')}
                  className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all"
                  required
                >
                  <option value="S">S - 대학평가, 재정지원사업 (30억 이상)</option>
                  <option value="A">A - 대학자체평가, 재정지원사업 (20억 이상)</option>
                  <option value="B">B - 재정지원사업 (10억 이상)</option>
                  <option value="C">C - 학과인증평가, AAA평가, 재정지원사업 (3억 이상)</option>
                  <option value="D">D - 기타 대학 발전 사업 (3억 미만)</option>
                </select>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold mb-2 text-gray-900 flex items-center gap-2">
                    <span>📅</span> 활동 시작일
                  </label>
                  <input
                    type="date"
                    value={activityStartDate}
                    onChange={(e) => setActivityStartDate(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-2 text-gray-900 flex items-center gap-2">
                    <span>📅</span> 활동 종료일
                  </label>
                  <input
                    type="date"
                    value={activityEndDate}
                    onChange={(e) => setActivityEndDate(e.target.value)}
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all"
                    required
                  />
                  <p className="text-sm text-gray-500 mt-1">* 최대 5개월까지만 인정됩니다</p>
                  {activityStartDate && activityEndDate && (
                    <p className="text-sm font-bold text-gray-900 mt-1">
                      활동 기간: {calculateMonths()}개월
                    </p>
                  )}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block font-semibold text-gray-900 flex items-center gap-2">
                    <span>👥</span> 성과참여자
                  </label>
                  <button
                    type="button"
                    onClick={addParticipant}
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-900 transition-all font-semibold flex items-center gap-1"
                  >
                    <span>➕</span> 추가
                  </button>
                </div>
                
                {participants.map((participant, index) => {
                  const months = calculateMonths();
                  const bonus = participant.position && months > 0 
                    ? calculateBonus(participant.position, supportGrade, months) 
                    : 0;
                  
                  return (
                    <div key={index} className="border-2 border-gray-300 rounded-lg p-4 mb-3 bg-gray-50">
                      <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-gray-900">👤 참여자 {index + 1}</span>
                        {participants.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeParticipant(index)}
                            className="text-gray-600 hover:text-gray-900 font-semibold text-sm"
                          >
                            ❌ 삭제
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          placeholder="부서명"
                          value={participant.deptName}
                          onChange={(e) => updateParticipant(index, 'deptName', e.target.value)}
                          className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                          required
                        />
                        <select
                          value={participant.position}
                          onChange={(e) => updateParticipant(index, 'position', e.target.value)}
                          className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                          required
                        >
                          <option value="">직책 선택</option>
                          <option value="위원/간사">위원/간사</option>
                          <option value="실무위원">실무위원</option>
                        </select>
                        <input
                          type="text"
                          placeholder="성명"
                          value={participant.name}
                          onChange={(e) => updateParticipant(index, 'name', e.target.value)}
                          className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                          required
                        />
                        <input
                          type="text"
                          placeholder="참여기간 (예: 2024.01-2024.12)"
                          value={participant.period}
                          onChange={(e) => updateParticipant(index, 'period', e.target.value)}
                          className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                          required
                        />
                        <input
                          type="text"
                          placeholder="기여내용"
                          value={participant.contribution}
                          onChange={(e) => updateParticipant(index, 'contribution', e.target.value)}
                          className="border-2 border-gray-300 rounded-lg px-3 py-2 col-span-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                          required
                        />
                      </div>
                      
                      {bonus > 0 && (
                        <div className="mt-3 pt-3 border-t border-gray-300">
                          <div className="bg-gray-800 text-white px-4 py-2 rounded-lg">
                            <p className="text-sm font-semibold flex items-center justify-between">
                              <span>💰 예상 성과금</span>
                              <span className="text-lg">{bonus.toLocaleString()}원</span>
                            </p>
                            <p className="text-xs text-gray-300 mt-1">
                              {participant.position} × {months}개월 × {(bonus / months).toLocaleString()}원/월
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {participants.length > 0 && calculateTotalBonus() > 0 && (
                <div className="bg-gray-900 text-white p-6 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                      <span>💰</span> 전체 성과금 합계
                    </h3>
                    <p className="text-3xl font-bold">{calculateTotalBonus().toLocaleString()}원</p>
                  </div>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p>• 지원 등급: {supportGrade}</p>
                    <p>• 활동 기간: {calculateMonths()}개월 (최대 5개월)</p>
                    <p>• 참여 인원: {participants.length}명</p>
                  </div>
                </div>
              )}

              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="block font-semibold text-gray-900 flex items-center gap-2">
                    <span>📎</span> 증빙자료
                  </label>
                  <button
                    type="button"
                    onClick={addEvidenceDocument}
                    className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-900 transition-all font-semibold flex items-center gap-1"
                  >
                    <span>➕</span> 추가
                  </button>
                </div>
                
                {evidenceDocuments.map((doc, index) => (
                  <div key={index} className="border-2 border-gray-300 rounded-lg p-4 mb-3 bg-gray-50">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-semibold text-gray-900">📄 증빙자료 {doc.no}</span>
                      {evidenceDocuments.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeEvidenceDocument(index)}
                          className="text-gray-600 hover:text-gray-900 font-semibold text-sm"
                        >
                          ❌ 삭제
                        </button>
                      )}
                    </div>
                    <div className="grid gap-3">
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="number"
                          placeholder="연번"
                          value={doc.no}
                          onChange={(e) => updateEvidenceDocument(index, 'no', parseInt(e.target.value))}
                          className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                          required
                        />
                        <input
                          type="text"
                          placeholder="제목"
                          value={doc.title}
                          onChange={(e) => updateEvidenceDocument(index, 'title', e.target.value)}
                          className="border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">파일 첨부</label>
                        <input
                          type="file"
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              updateEvidenceDocument(index, 'file', e.target.files[0]);
                            }
                          }}
                          className="w-full border-2 border-gray-300 rounded-lg px-3 py-2 focus:border-gray-800 focus:ring focus:ring-gray-200 transition-all bg-white"
                        />
                        {doc.file && (
                          <p className="text-sm text-gray-600 mt-1">
                            📄 {doc.file.name} ({(doc.file.size / 1024).toFixed(1)} KB)
                          </p>
                        )}
                        {doc.fileName && !doc.file && (
                          <p className="text-sm text-gray-600 mt-1">
                            📄 {doc.fileName}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  type="submit"
                  className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 transition-all font-bold flex items-center gap-2"
                >
                  <span>{editingAgenda ? '✅' : '🚀'}</span>
                  {editingAgenda ? '수정 완료' : '제출하기'}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="bg-gray-600 text-white px-8 py-3 rounded-lg hover:bg-gray-700 transition-all font-bold flex items-center gap-2"
                >
                  <span>❌</span> 취소
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
