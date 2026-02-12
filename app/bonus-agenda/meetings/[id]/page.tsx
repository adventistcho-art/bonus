'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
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
  status: string;
  admin_comment: string;
}

interface Meeting {
  id: number;
  meeting_number: string;
  meeting_date: string;
  meeting_location: string;
  prayer_leader: string;
  attendees: string;
  agenda_ids: string;
  agendas: Agenda[];
}

export default function MeetingPage() {
  const router = useRouter();
  const params = useParams();
  const [session, setSession] = useState<any>(null);
  const [meeting, setMeeting] = useState<Meeting | null>(null);

  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    if (session && params.id) {
      loadMeeting(params.id as string);
    }
  }, [session, params.id]);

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

  const loadMeeting = async (id: string) => {
    try {
      const res = await fetch(`/api/bonus-agenda/meetings/${id}`);
      const data = await res.json();

      if (data.error) {
        alert(data.error);
        router.push('/bonus-agenda/admin');
        return;
      }

      setMeeting(data);
    } catch (error) {
      console.error('Load meeting error:', error);
      alert('회의록을 불러오는 중 오류가 발생했습니다.');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!session || !meeting) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">로딩 중...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      {/* 인쇄 시 숨길 버튼들 */}
      <div className="mb-6 print:hidden flex gap-4">
        <Link href="/bonus-agenda/admin">
          <button className="text-blue-500 hover:underline">
            ← 관리자 페이지로 돌아가기
          </button>
        </Link>
        <button
          onClick={handlePrint}
          className="bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
        >
          PDF 저장
        </button>
      </div>

      {/* 회의록 내용 */}
      <div className="bg-white p-8 print:p-0">
        <h1 className="text-3xl font-bold text-center mb-8">
          성과상여금심의위원회 회의록
        </h1>

        <div className="mb-8 space-y-2">
          <div className="flex">
            <span className="font-medium w-32">회의 차수:</span>
            <span>{meeting.meeting_number}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-32">회의 일자:</span>
            <span>{new Date(meeting.meeting_date).toLocaleDateString('ko-KR', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</span>
          </div>
          <div className="flex">
            <span className="font-medium w-32">회의 장소:</span>
            <span>{meeting.meeting_location}</span>
          </div>
          {meeting.prayer_leader && (
            <div className="flex">
              <span className="font-medium w-32">기도자:</span>
              <span>{meeting.prayer_leader}</span>
            </div>
          )}
          {meeting.attendees && (
            <div className="flex">
              <span className="font-medium w-32">참석자:</span>
              <span>{meeting.attendees}</span>
            </div>
          )}
        </div>

        <hr className="my-8 border-t-2 border-gray-300" />

        <h2 className="text-2xl font-bold mb-6">상정 안건</h2>

        <div className="space-y-8">
          {meeting.agendas && meeting.agendas.length > 0 ? (
            meeting.agendas.map((agenda, index) => {
              const participants = typeof agenda.participants === 'string' 
                ? JSON.parse(agenda.participants) 
                : agenda.participants;
              
              const evidenceDocuments = typeof agenda.evidence_documents === 'string' 
                ? JSON.parse(agenda.evidence_documents) 
                : agenda.evidence_documents;

              return (
                <div key={agenda.id} className="border-b pb-6 last:border-b-0">
                  <h3 className="text-xl font-bold mb-4">
                    {index + 1}. {agenda.dept_name}
                  </h3>

                  <div className="mb-4">
                    <p className="font-medium mb-2">제출자:</p>
                    <p className="text-gray-700">{agenda.username}</p>
                  </div>

                  <div className="mb-4">
                    <p className="font-medium mb-2">성과 개요:</p>
                    <p className="text-gray-700 whitespace-pre-wrap">{agenda.overview}</p>
                  </div>

                  {agenda.decision_number && (
                    <div className="mb-4">
                      <p className="font-medium mb-2">사업결의번호:</p>
                      <p className="text-gray-700">{agenda.decision_number}</p>
                    </div>
                  )}

                  <div className="mb-4">
                    <p className="font-medium mb-2">성과참여자:</p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border-collapse">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 px-3 py-2 text-left">부서명</th>
                            <th className="border border-gray-300 px-3 py-2 text-left">직책</th>
                            <th className="border border-gray-300 px-3 py-2 text-left">성명</th>
                            <th className="border border-gray-300 px-3 py-2 text-left">참여기간</th>
                            <th className="border border-gray-300 px-3 py-2 text-left">기여내용</th>
                          </tr>
                        </thead>
                        <tbody>
                          {participants.map((p: Participant, idx: number) => (
                            <tr key={idx}>
                              <td className="border border-gray-300 px-3 py-2">{p.deptName}</td>
                              <td className="border border-gray-300 px-3 py-2">{p.position}</td>
                              <td className="border border-gray-300 px-3 py-2">{p.name}</td>
                              <td className="border border-gray-300 px-3 py-2">{p.period}</td>
                              <td className="border border-gray-300 px-3 py-2">{p.contribution}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="font-medium mb-2">증빙자료:</p>
                    <div className="overflow-x-auto">
                      <table className="min-w-full text-sm border-collapse">
                        <thead>
                          <tr className="bg-gray-100">
                            <th className="border border-gray-300 px-3 py-2 text-left">연번</th>
                            <th className="border border-gray-300 px-3 py-2 text-left">제목</th>
                            <th className="border border-gray-300 px-3 py-2 text-left">파일명</th>
                          </tr>
                        </thead>
                        <tbody>
                          {evidenceDocuments.map((doc: EvidenceDocument, idx: number) => (
                            <tr key={idx}>
                              <td className="border border-gray-300 px-3 py-2">{doc.no}</td>
                              <td className="border border-gray-300 px-3 py-2">{doc.title}</td>
                              <td className="border border-gray-300 px-3 py-2">{doc.fileName}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {agenda.admin_comment && (
                    <div className="mb-4 bg-gray-50 p-4 rounded print:bg-gray-100">
                      <p className="font-medium mb-2">검토 의견:</p>
                      <p className="text-gray-700 whitespace-pre-wrap">{agenda.admin_comment}</p>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="text-center py-8 text-gray-500">
              상정된 안건이 없습니다.
            </div>
          )}
        </div>
      </div>

      {/* 인쇄 스타일 */}
      <style jsx global>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none !important;
          }
          .print\\:p-0 {
            padding: 0 !important;
          }
          .print\\:bg-gray-100 {
            background-color: #f3f4f6 !important;
          }
          @page {
            margin: 2cm;
          }
        }
      `}</style>
    </div>
  );
}
