import { NextRequest, NextResponse } from 'next/server';
import { getAgendas } from '@/lib/memory-db';

// GET - 안건 목록 조회
export async function GET(request: NextRequest) {
  try {
    // 세션 체크
    const sessionRes = await fetch(`${request.nextUrl.origin}/api/auth/session`);
    const sessionData = await sessionRes.json();
    
    if (!sessionData.authenticated) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    const { userId, role } = sessionData.session;

    // 메모리 DB에서 조회
    let agendas = getAgendas();
    
    // 일반 사용자는 본인 안건만 조회
    if (role !== 'admin') {
      agendas = agendas.filter(a => a.user_id === userId);
    }

    return NextResponse.json(agendas);
  } catch (error: any) {
    console.error('GET agendas error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// POST - 안건 제출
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

    const body = await request.json();
    const { 
      deptName, 
      overview, 
      decisionNumber, 
      supportGrade,
      activityStartDate,
      activityEndDate,
      uploadedFiles,
      year,
      participants, 
      evidenceDocuments 
    } = body;

    // 유효성 검사
    if (!deptName || !overview || !participants || !evidenceDocuments) {
      return NextResponse.json(
        { error: '필수 항목을 모두 입력해주세요.' },
        { status: 400 }
      );
    }

    const { userId, username } = sessionData.session;
    
    // 메모리 DB에 저장
    const { addAgenda } = await import('@/lib/memory-db');
    const newAgenda = addAgenda({
      user_id: userId,
      username: username,
      dept_name: deptName,
      overview: overview,
      decision_number: decisionNumber || null,
      support_grade: supportGrade || 'C',
      activity_start_date: activityStartDate || null,
      activity_end_date: activityEndDate || null,
      uploaded_files: uploadedFiles || null,
      year: year || new Date().getFullYear(),
      participants: JSON.stringify(participants),
      evidence_documents: JSON.stringify(evidenceDocuments),
      status: 'pending',
      admin_comment: null,
    });

    return NextResponse.json({
      success: true,
      id: newAgenda.id,
      message: '안건이 성공적으로 제출되었습니다.'
    });
  } catch (error: any) {
    console.error('POST agenda error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// PUT - 안건 수정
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

    const body = await request.json();
    const { 
      id, 
      deptName, 
      overview, 
      decisionNumber,
      supportGrade,
      activityStartDate,
      activityEndDate,
      uploadedFiles,
      year,
      participants, 
      evidenceDocuments 
    } = body;

    if (!id) {
      return NextResponse.json(
        { error: '안건 ID가 필요합니다.' },
        { status: 400 }
      );
    }

    const { userId } = sessionData.session;
    const { getAgendaById, updateAgenda } = await import('@/lib/memory-db');

    // 안건 소유자 확인
    const agenda = getAgendaById(id);
    
    if (!agenda) {
      return NextResponse.json(
        { error: '안건을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    if (agenda.user_id !== userId) {
      return NextResponse.json(
        { error: '권한이 없습니다.' },
        { status: 403 }
      );
    }

    updateAgenda(id, {
      dept_name: deptName,
      overview: overview,
      decision_number: decisionNumber || null,
      support_grade: supportGrade || 'C',
      activity_start_date: activityStartDate || null,
      activity_end_date: activityEndDate || null,
      uploaded_files: uploadedFiles || null,
      year: year || new Date().getFullYear(),
      participants: JSON.stringify(participants),
      evidence_documents: JSON.stringify(evidenceDocuments),
    });

    return NextResponse.json({
      success: true,
      message: '안건이 성공적으로 수정되었습니다.'
    });
  } catch (error: any) {
    console.error('PUT agenda error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - 안건 삭제
export async function DELETE(request: NextRequest) {
  try {
    const sessionRes = await fetch(`${request.nextUrl.origin}/api/auth/session`);
    const sessionData = await sessionRes.json();
    
    if (!sessionData.authenticated) {
      return NextResponse.json(
        { error: '인증이 필요합니다.' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { id } = body;

    if (!id) {
      return NextResponse.json(
        { error: '안건 ID가 필요합니다.' },
        { status: 400 }
      );
    }

    const { userId } = sessionData.session;
    const { getAgendaById, deleteAgenda } = await import('@/lib/memory-db');

    // 안건 소유자 확인
    const agenda = getAgendaById(id);
    
    if (!agenda) {
      return NextResponse.json(
        { error: '안건을 찾을 수 없습니다.' },
        { status: 404 }
      );
    }

    if (agenda.user_id !== userId) {
      return NextResponse.json(
        { error: '권한이 없습니다.' },
        { status: 403 }
      );
    }

    deleteAgenda(id);

    return NextResponse.json({
      success: true,
      message: '안건이 성공적으로 삭제되었습니다.'
    });
  } catch (error: any) {
    console.error('DELETE agenda error:', error);
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}
