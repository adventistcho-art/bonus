import { NextRequest, NextResponse } from 'next/server';
import { getMeetingById, getAgendaById } from '@/lib/memory-db';

// GET - 특정 회의록 상세 조회
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const sessionRes = await fetch(`${request.nextUrl.origin}/api/auth/session`);
    const sessionData = await sessionRes.json();
    
    if (!sessionData.authenticated) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    // 관리자 권한 확인
    if (sessionData.session.role !== 'admin') {
      return NextResponse.json(
        { error: '관리자 권한이 필요합니다.' },
        { status: 403 }
      );
    }

    const { id } = params;

    // 회의록 조회
    const meeting = getMeetingById(parseInt(id));

    if (!meeting) {
      return NextResponse.json(
        { error: '회의록을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    const agendaIds = JSON.parse(meeting.agenda_ids);

    // 안건 목록 조회
    if (agendaIds.length > 0) {
      meeting.agendas = agendaIds.map((aid: number) => getAgendaById(aid)).filter(Boolean);
    } else {
      meeting.agendas = [];
    }

    return NextResponse.json(meeting);
  } catch (error: any) {
    console.error('GET meeting detail error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
