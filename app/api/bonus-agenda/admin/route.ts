import { NextRequest, NextResponse } from 'next/server';
import { updateAgenda } from '@/lib/memory-db';

// PUT - 안건 상태 변경 및 관리자 의견 작성
export async function PUT(request: NextRequest) {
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
    const { id, status, adminComment, deptName } = body;

    if (!id || !status) {
      return NextResponse.json(
        { error: '안건 ID와 상태가 필요합니다.' },
        { status: 400 }
      );
    }

    // 유효한 상태 값 확인
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return NextResponse.json(
        { error: '유효하지 않은 상태 값입니다.' },
        { status: 400 }
      );
    }

    const updates: any = {
      status: status,
      admin_comment: adminComment || null,
    };

    // 부서명이 제공된 경우 업데이트
    if (deptName !== undefined && deptName !== null) {
      updates.dept_name = deptName;
    }

    updateAgenda(id, updates);

    return NextResponse.json({
      success: true,
      message: '안건 상태가 성공적으로 변경되었습니다.'
    });
  } catch (error: any) {
    console.error('Admin PUT agenda error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
