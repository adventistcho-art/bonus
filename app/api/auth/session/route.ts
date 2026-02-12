import { NextResponse } from 'next/server';

// 실제 환경에서는 세션 스토어나 JWT를 사용해야 합니다
// 이것은 데모용 임시 구현입니다
export async function GET() {
  // 여기서는 임시로 하드코딩된 세션을 반환합니다
  // 실제 환경에서는 쿠키나 헤더에서 세션을 확인해야 합니다
  
  // TODO: 실제 세션 체크 로직 구현
  // const sessionId = cookies().get('session_id')?.value;
  // if (!sessionId) { return 401 }
  
  return NextResponse.json({
    authenticated: true,
    session: {
      userId: 'user123',
      username: '홍길동',
      role: 'admin', // 또는 'user'
      deptName: '기획처'
    }
  });
}
