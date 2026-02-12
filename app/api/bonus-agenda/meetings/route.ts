import { NextRequest, NextResponse } from 'next/server';
import { getInMemoryDB, addMeeting } from '@/lib/memory-db';

// GET - 회의록 목록 조회
export async function GET(request: NextRequest) {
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

    const db = getInMemoryDB();

    return NextResponse.json(db.meetings);
  } catch (error: any) {
    console.error('GET meetings error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// POST - 회의록 생성
export async function POST(request: NextRequest) {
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

    const body = await request.json();
    const {
      meetingNumber,
      meetingDate,
      meetingLocation,
      prayerLeader,
      attendees,
      agendaIds
    } = body;

    // 유효성 검사
    if (!meetingNumber || !meetingDate || !meetingLocation || !agendaIds || agendaIds.length === 0) {
      return NextResponse.json(
        { error: '필수 항목을 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    const { userId } = sessionData.session;

    const newMeeting = addMeeting({
      meeting_number: meetingNumber,
      meeting_date: meetingDate,
      meeting_location: meetingLocation,
      prayer_leader: prayerLeader || null,
      attendees: attendees || null,
      agenda_ids: JSON.stringify(agendaIds),
      created_by: userId,
    });

    return NextResponse.json({
      success: true,
      id: newMeeting.id,
      message: '회의록이 성공적으로 생성되었습니다.'
    });
  } catch (error: any) {
    console.error('POST meeting error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
