import { NextRequest, NextResponse } from 'next/server';
import { getInMemoryDB, updateSettings } from '@/lib/memory-db';

// GET - 현재 설정 조회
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

    const db = getInMemoryDB();

    return NextResponse.json({
      submissionStartDate: db.settings.submissionStartDate,
      submissionEndDate: db.settings.submissionEndDate
    });
  } catch (error: any) {
    console.error('GET settings error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// POST - 제출 기간 설정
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
    const { submissionStartDate, submissionEndDate } = body;

    if (!submissionStartDate || !submissionEndDate) {
      return NextResponse.json(
        { error: '시작일과 종료일을 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    updateSettings({
      submissionStartDate,
      submissionEndDate,
    });

    return NextResponse.json({
      success: true,
      message: '제출 기간이 성공적으로 설정되었습니다.'
    });
  } catch (error: any) {
    console.error('POST settings error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
