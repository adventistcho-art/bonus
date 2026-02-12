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
}

interface Agenda {
  id: number;
  user_id: string;
  username: string;
  dept_name: string;
  overview: string;
  decision_number: string;
  participants: string | Participant[];
  evidence_documents: string | EvidenceDocument[];
  status: 'pending' | 'approved' | 'rejected';
  admin_comment: string;
  created_at: string;
}

interface Meeting {
  id: number;
  meeting_number: string;
  meeting_date: string;
  meeting_location: string;
  created_at: string;
}

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'agendas' | 'settings' | 'meetings'>('agendas');
  const [session, setSession] = useState<any>(null);
  const [agendas, setAgendas] = useState<Agenda[]>([]);
  const [filteredAgendas, setFilteredAgendas] = useState<Agenda[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [meetings, setMeetings] = useState<Meeting[]>([]);

  // 제출 기간 설정
  const [submissionStartDate, setSubmissionStartDate] = useState('');
  const [submissionEndDate, setSubmissionEndDate] = useState('');

  // 회의록 생성
  const [meetingNumber, setMeetingNumber] = useState('');
  const [meetingDate, setMeetingDate] = useState('');
  const [meetingLocation, setMeetingLocation] = useState('');
  const [prayerLeader, setPrayerLeader] = useState('');
  const [attendees, setAttendees] = useState('');
  const [selectedAgendaIds, setSelectedAgendaIds] = useState<number[]>([]);

  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    if (session) {
      if (activeTab === 'agendas') {
        loadAgendas();
      } else if (activeTab === 'settings') {
        loadSettings();
      } else if (activeTab === 'meetings') {
        loadMeetings();
      }
    }
  }, [activeTab, session]);

  useEffect(() => {
    if (filter === 'all') {
      setFilteredAgendas(agendas);
    } else {
      setFilteredAgendas(agendas.filter(a => a.status === filter));
    }
  }, [filter, agendas]);

  const checkAdmin = async () => {
    try {
      const res = await fetch('/api/auth/session');
      const data = await res.json();

      if (!data.authenticated || data.session.role !== 'admin') {
        alert('관리자 권한이 필요합니다.');
        router.push('/bonus-agenda');
        return;
      }

      setSession(data.session);
    } catch (error) {
      console.error('Admin check error:', error);
      alert('권한 확인 중 오류가 발생했습니다.');
    }
  };

  const loadAgendas = async () => {
    try {
      console.log('[Admin] Loading agendas...');
      const res = await fetch('/api/bonus-agenda');
      const data = await res.json();
      console.log('[Admin] Loaded agendas:', data);
      
      if (!data.error && Array.isArray(data)) {
        setAgendas(data);
        console.log('[Admin] Agendas set:', data.length);
      } else {
        console.log('[Admin] No agendas or error:', data);
        setAgendas([]);
      }
    } catch (error) {
      console.error('[Admin] Load agendas error:', error);
      setAgendas([]);
      alert('안건 목록을 불러오는 중 오류가 발생했습니다.');
    }
  };

  const loadSettings = async () => {
    try {
      const res = await fetch('/api/bonus-agenda/settings');
      const data = await res.json();
      setSubmissionStartDate(data.submissionStartDate || '');
      setSubmissionEndDate(data.submissionEndDate || '');
    } catch (error) {
      console.error('Load settings error:', error);
    }
  };

  const loadMeetings = async () => {
    try {
      const res = await fetch('/api/bonus-agenda/meetings');
      const data = await res.json();
      setMeetings(data);
      loadAgendas(); // 회의록 생성을 위해 안건도 로드
    } catch (error) {
      console.error('Load meetings error:', error);
      alert('회의록 목록을 불러오는 중 오류가 발생했습니다.');
    }
  };

  const updateAgendaStatus = async (id: number, status: string, adminComment: string, deptName?: string) => {
    try {
      const res = await fetch('/api/bonus-agenda/admin', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status, adminComment, deptName })
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message);
        loadAgendas();
      } else {
        alert(data.error || '오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Update status error:', error);
      alert('상태 변경 중 오류가 발생했습니다.');
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!submissionStartDate || !submissionEndDate) {
      alert('시작일과 종료일을 모두 입력해주세요.');
      return;
    }

    try {
      const res = await fetch('/api/bonus-agenda/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ submissionStartDate, submissionEndDate })
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message);
      } else {
        alert(data.error || '오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Save settings error:', error);
      alert('설정 저장 중 오류가 발생했습니다.');
    }
  };

  const createMeeting = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!meetingNumber || !meetingDate || !meetingLocation) {
      alert('회의 차수, 일시, 장소는 필수 항목입니다.');
      return;
    }

    if (selectedAgendaIds.length === 0) {
      const confirmed = confirm('선택된 안건이 없습니다. 그래도 회의록을 생성하시겠습니까?');
      if (!confirmed) return;
    }

    try {
      const res = await fetch('/api/bonus-agenda/meetings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          meetingNumber,
          meetingDate,
          meetingLocation,
          prayerLeader,
          attendees,
          agendaIds: selectedAgendaIds
        })
      });

      const data = await res.json();

      if (data.success) {
        alert(data.message);
        // 폼 초기화
        setMeetingNumber('');
        setMeetingDate('');
        setMeetingLocation('');
        setPrayerLeader('');
        setAttendees('');
        setSelectedAgendaIds([]);
        loadMeetings();
      } else {
        alert(data.error || '오류가 발생했습니다.');
      }
    } catch (error) {
      console.error('Create meeting error:', error);
      alert('회의록 생성 중 오류가 발생했습니다.');
    }
  };

  const toggleAgendaSelection = (id: number) => {
    setSelectedAgendaIds(prev => 
      prev.includes(id) 
        ? prev.filter(aid => aid !== id)
        : [...prev, id]
    );
  };

  const getStatusBadge = (status: string) => {
    const badges = {
      pending: 'bg-yellow-100 text-yellow-800',
      approved: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };
    const labels = {
      pending: '대기중',
      approved: '승인',
      rejected: '거절'
    };
    return (
      <span className={`px-2 py-1 rounded text-sm ${badges[status as keyof typeof badges]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  if (!session) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">성과상여금 안건 관리 (관리자)</h1>
        <Link href="/bonus-agenda">
          <button className="text-blue-500 hover:underline">← 사용자 페이지로 돌아가기</button>
        </Link>
      </div>

      {/* 탭 메뉴 */}
      <div className="border-b mb-6">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab('agendas')}
            className={`px-4 py-2 ${activeTab === 'agendas' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
          >
            안건 관리
          </button>
          <button
            onClick={() => setActiveTab('settings')}
            className={`px-4 py-2 ${activeTab === 'settings' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
          >
            제출 기간 설정
          </button>
          <button
            onClick={() => setActiveTab('meetings')}
            className={`px-4 py-2 ${activeTab === 'meetings' ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-600'}`}
          >
            회의록 관리
          </button>
        </div>
      </div>

      {/* 안건 관리 탭 */}
      {activeTab === 'agendas' && (
        <div>
          <div className="mb-4 flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded ${filter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            >
              전체
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded ${filter === 'pending' ? 'bg-yellow-500 text-white' : 'bg-gray-200'}`}
            >
              대기중
            </button>
            <button
              onClick={() => setFilter('approved')}
              className={`px-4 py-2 rounded ${filter === 'approved' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}
            >
              승인
            </button>
            <button
              onClick={() => setFilter('rejected')}
              className={`px-4 py-2 rounded ${filter === 'rejected' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}
            >
              거절
            </button>
          </div>

          <div className="space-y-4">
            {filteredAgendas.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                {filter === 'all' ? '등록된 안건이 없습니다.' : `${filter} 상태의 안건이 없습니다.`}
              </div>
            ) : (
              filteredAgendas.map((agenda) => (
                <AgendaCard
                  key={agenda.id}
                  agenda={agenda}
                  onUpdate={updateAgendaStatus}
                  getStatusBadge={getStatusBadge}
                />
              ))
            )}
          </div>
        </div>
      )}

      {/* 제출 기간 설정 탭 */}
      {activeTab === 'settings' && (
        <div className="max-w-2xl">
          <h2 className="text-xl font-semibold mb-4">안건 제출 기간 설정</h2>
          <form onSubmit={saveSettings} className="space-y-4">
            <div>
              <label className="block font-medium mb-2">제출 시작일</label>
              <input
                type="date"
                value={submissionStartDate}
                onChange={(e) => setSubmissionStartDate(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block font-medium mb-2">제출 마감일</label>
              <input
                type="date"
                value={submissionEndDate}
                onChange={(e) => setSubmissionEndDate(e.target.value)}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
            >
              설정 저장
            </button>
          </form>
        </div>
      )}

      {/* 회의록 관리 탭 */}
      {activeTab === 'meetings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <h2 className="text-xl font-semibold mb-4">기존 회의록 목록</h2>
            <div className="space-y-2">
              {meetings.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  생성된 회의록이 없습니다.
                </div>
              ) : (
                meetings.map((meeting) => (
                  <div key={meeting.id} className="border rounded p-4 bg-white shadow-sm">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold">{meeting.meeting_number}</h3>
                        <p className="text-sm text-gray-600">
                          일자: {new Date(meeting.meeting_date).toLocaleDateString('ko-KR')}
                        </p>
                        <p className="text-sm text-gray-600">
                          장소: {meeting.meeting_location}
                        </p>
                      </div>
                      <Link href={`/bonus-agenda/meetings/${meeting.id}`}>
                        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                          회의록 보기
                        </button>
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">새 회의록 생성</h2>
            <form onSubmit={createMeeting} className="space-y-4">
              <div>
                <label className="block font-medium mb-2">회의 차수</label>
                <input
                  type="text"
                  placeholder="예: 2024-1차"
                  value={meetingNumber}
                  onChange={(e) => setMeetingNumber(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block font-medium mb-2">회의 일자</label>
                <input
                  type="date"
                  value={meetingDate}
                  onChange={(e) => setMeetingDate(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block font-medium mb-2">회의 장소</label>
                <input
                  type="text"
                  placeholder="예: 본관 회의실"
                  value={meetingLocation}
                  onChange={(e) => setMeetingLocation(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block font-medium mb-2">기도자 (선택)</label>
                <input
                  type="text"
                  value={prayerLeader}
                  onChange={(e) => setPrayerLeader(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-2">참석자 (선택)</label>
                <input
                  type="text"
                  placeholder="예: 홍길동, 김철수, 이영희"
                  value={attendees}
                  onChange={(e) => setAttendees(e.target.value)}
                  className="w-full border rounded px-3 py-2"
                />
              </div>
              <div>
                <label className="block font-medium mb-2">상정 안건 선택 (승인된 안건만)</label>
                <div className="border rounded p-3 max-h-60 overflow-y-auto space-y-2">
                  {agendas.filter(a => a.status === 'approved').length === 0 ? (
                    <div className="text-sm text-gray-500">승인된 안건이 없습니다.</div>
                  ) : (
                    agendas.filter(a => a.status === 'approved').map((agenda) => (
                      <label key={agenda.id} className="flex items-start gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedAgendaIds.includes(agenda.id)}
                          onChange={() => toggleAgendaSelection(agenda.id)}
                          className="mt-1"
                        />
                        <div className="text-sm">
                          <div className="font-medium">{agenda.dept_name}</div>
                          <div className="text-gray-600 line-clamp-2">{agenda.overview}</div>
                        </div>
                      </label>
                    ))
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1">
                  선택된 안건: {selectedAgendaIds.length}개
                </p>
              </div>
              <button
                type="submit"
                className="w-full bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
              >
                회의록 생성
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// 안건 카드 컴포넌트
function AgendaCard({
  agenda,
  onUpdate,
  getStatusBadge
}: {
  agenda: Agenda;
  onUpdate: (id: number, status: string, adminComment: string, deptName?: string) => void;
  getStatusBadge: (status: string) => React.ReactNode;
}) {
  const [status, setStatus] = useState(agenda.status);
  const [adminComment, setAdminComment] = useState(agenda.admin_comment || '');
  const [deptName, setDeptName] = useState(agenda.dept_name);
  const [isEditingDept, setIsEditingDept] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const handleSave = () => {
    onUpdate(agenda.id, status, adminComment, deptName);
  };

  const participants = typeof agenda.participants === 'string' 
    ? JSON.parse(agenda.participants) 
    : agenda.participants;
  
  const evidenceDocuments = typeof agenda.evidence_documents === 'string' 
    ? JSON.parse(agenda.evidence_documents) 
    : agenda.evidence_documents;

  return (
    <div className="border rounded-lg p-6 bg-white shadow-sm">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {isEditingDept ? (
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={deptName}
                  onChange={(e) => setDeptName(e.target.value)}
                  className="border rounded px-3 py-1 text-lg font-semibold"
                  placeholder="부서명"
                />
                <button
                  onClick={() => {
                    setIsEditingDept(false);
                    handleSave();
                  }}
                  className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
                >
                  저장
                </button>
                <button
                  onClick={() => {
                    setDeptName(agenda.dept_name);
                    setIsEditingDept(false);
                  }}
                  className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
                >
                  취소
                </button>
              </div>
            ) : (
              <h3 className="text-lg font-semibold">
                {deptName} - {agenda.username}
                <button
                  onClick={() => setIsEditingDept(true)}
                  className="ml-2 text-blue-500 text-sm hover:underline"
                >
                  [부서명 수정]
                </button>
              </h3>
            )}
          </div>
          <p className="text-sm text-gray-500">
            제출일: {new Date(agenda.created_at).toLocaleDateString('ko-KR')}
          </p>
        </div>
        <div>{getStatusBadge(agenda.status)}</div>
      </div>

      <div className="mb-4">
        <p className="font-medium">성과 개요:</p>
        <p className="text-gray-700 whitespace-pre-wrap">{agenda.overview}</p>
      </div>

      {agenda.decision_number && (
        <div className="mb-4">
          <p className="font-medium">사업결의번호:</p>
          <p className="text-gray-700">{agenda.decision_number}</p>
        </div>
      )}

      <button
        onClick={() => setShowDetails(!showDetails)}
        className="text-blue-500 hover:underline mb-4"
      >
        {showDetails ? '상세정보 숨기기' : '상세정보 보기'}
      </button>

      {showDetails && (
        <div className="mb-4 bg-gray-50 p-4 rounded space-y-4">
          <div>
            <p className="font-medium mb-2">성과참여자:</p>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-2 py-1 border">부서명</th>
                    <th className="px-2 py-1 border">직책</th>
                    <th className="px-2 py-1 border">성명</th>
                    <th className="px-2 py-1 border">참여기간</th>
                    <th className="px-2 py-1 border">기여내용</th>
                  </tr>
                </thead>
                <tbody>
                  {participants.map((p: Participant, idx: number) => (
                    <tr key={idx}>
                      <td className="px-2 py-1 border">{p.deptName}</td>
                      <td className="px-2 py-1 border">{p.position}</td>
                      <td className="px-2 py-1 border">{p.name}</td>
                      <td className="px-2 py-1 border">{p.period}</td>
                      <td className="px-2 py-1 border">{p.contribution}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <p className="font-medium mb-2">증빙자료:</p>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="px-2 py-1 border">연번</th>
                    <th className="px-2 py-1 border">제목</th>
                    <th className="px-2 py-1 border">파일명</th>
                  </tr>
                </thead>
                <tbody>
                  {evidenceDocuments.map((doc: EvidenceDocument, idx: number) => (
                    <tr key={idx}>
                      <td className="px-2 py-1 border">{doc.no}</td>
                      <td className="px-2 py-1 border">{doc.title}</td>
                      <td className="px-2 py-1 border">{doc.fileName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-3 border-t pt-4">
        <div>
          <label className="block font-medium mb-2">상태 변경</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as any)}
            className="w-full border rounded px-3 py-2"
          >
            <option value="pending">대기중</option>
            <option value="approved">승인</option>
            <option value="rejected">거절</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">관리자 의견</label>
          <textarea
            value={adminComment}
            onChange={(e) => setAdminComment(e.target.value)}
            className="w-full border rounded px-3 py-2 h-24"
            placeholder="안건에 대한 의견을 입력하세요..."
          />
        </div>

        <button
          onClick={handleSave}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          저장
        </button>
      </div>
    </div>
  );
}
