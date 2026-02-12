import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    success: true,
    message: '데이터베이스가 메모리 모드로 실행 중입니다. 별도 초기화가 필요하지 않습니다.'
  });
}
