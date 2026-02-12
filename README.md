# 성과상여금 심의 시스템

성과상여금 안건 제출 및 관리를 위한 Next.js 기반 웹 애플리케이션입니다.

## 주요 기능

- ✅ 안건 제출 및 관리
- ✅ 관리자 승인/반려 시스템
- ✅ 회의록 생성
- ✅ 성과금 자동 계산 (지원등급, 활동기간, 직책 기준)
- ✅ 제출 기간 설정
- ✅ 파일 첨부 (증빙자료)

## 기술 스택

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **Database**: In-Memory DB (개발용, 실제 배포 시 MySQL/PostgreSQL로 교체 가능)

## 로컬 개발 환경 설정

### 1. 필수 요구사항
- Node.js 18.x 이상
- npm 또는 yarn

### 2. 설치 및 실행

```bash
# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

개발 서버가 실행되면 http://localhost:3000 에서 확인할 수 있습니다.

### 3. 기본 계정

**일반 사용자:**
- ID: user
- PW: user123
- 부서: 기획처

**관리자:**
- ID: admin
- PW: admin123

## 프로덕션 배포

### Vercel 배포 (권장)

1. GitHub에 코드 푸시
2. [Vercel](https://vercel.com)에 로그인
3. "New Project" 클릭
4. GitHub 저장소 선택
5. 자동 배포 완료

### 일반 서버 배포

```bash
# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

서버는 기본적으로 3000 포트에서 실행됩니다.

### 환경 변수 설정 (선택사항)

프로젝트 루트에 `.env.local` 파일 생성:

```env
# 포트 설정 (기본값: 3000)
PORT=3000

# NODE_ENV (production/development)
NODE_ENV=production
```

## 프로젝트 구조

```
bonus/
├── app/                      # Next.js 앱 디렉토리
│   ├── api/                 # API 라우트
│   │   ├── auth/           # 인증 관련
│   │   └── bonus-agenda/   # 안건 관련
│   ├── bonus-agenda/       # 안건 페이지
│   │   ├── admin/         # 관리자 페이지
│   │   └── meetings/      # 회의록 페이지
│   ├── globals.css        # 전역 스타일
│   ├── layout.tsx         # 레이아웃 컴포넌트
│   └── page.tsx           # 메인 페이지
├── lib/                    # 유틸리티 함수
│   └── memory-db.ts       # 인메모리 DB
├── public/                 # 정적 파일
├── .gitignore
├── next.config.js
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## 데이터베이스 연동 (선택사항)

현재는 개발 편의를 위해 인메모리 DB를 사용합니다. 
실제 프로덕션 환경에서는 `lib/memory-db.ts` 대신 MySQL, PostgreSQL 등을 연동하세요.

### MySQL/PostgreSQL 연동 예시

1. Prisma 설치
```bash
npm install @prisma/client
npm install -D prisma
```

2. Prisma 초기화
```bash
npx prisma init
```

3. `schema.prisma` 파일 수정 후 마이그레이션
```bash
npx prisma migrate dev
```

## 문의

문제가 발생하거나 질문이 있으시면 이슈를 등록해주세요.

## 라이선스

이 프로젝트는 내부 사용을 위한 프로젝트입니다.
