# 🎉 성과상여금심의위원회 안건 제출 시스템

**프로젝트가 성공적으로 생성되었습니다!**

## 📦 생성된 파일들

### 📂 애플리케이션 파일
```
app/
├── api/                            # API 엔드포인트
│   ├── auth/session/               # 세션 인증
│   └── bonus-agenda/               # 안건 관련 API
│       ├── route.ts                # 안건 CRUD
│       ├── admin/route.ts          # 관리자 기능
│       ├── settings/route.ts       # 제출 기간 설정
│       ├── meetings/               # 회의록 API
│       └── setup/route.ts          # DB 초기화
├── bonus-agenda/                   # 페이지
│   ├── page.tsx                    # 사용자 안건 페이지
│   ├── admin/page.tsx              # 관리자 페이지
│   └── meetings/[id]/page.tsx      # 회의록 페이지
├── layout.tsx                      # 루트 레이아웃
├── page.tsx                        # 메인 페이지
└── globals.css                     # 글로벌 스타일

lib/
└── db.ts                           # 데이터베이스 유틸리티
```

### 📝 문서 파일
- `README.md` - 프로젝트 소개 및 기본 사용법
- `DEVELOPMENT_GUIDE.md` - 상세 개발 가이드
- `QUICKSTART.md` - 빠른 시작 가이드
- `PROJECT_SUMMARY.md` - 프로젝트 요약
- `START_HERE.md` - 이 파일 (시작 가이드)

### 🛠️ 설정 파일
- `package.json` - 프로젝트 의존성
- `tsconfig.json` - TypeScript 설정
- `tailwind.config.ts` - Tailwind CSS 설정
- `next.config.js` - Next.js 설정
- `.env.example` - 환경변수 예시

### 📜 스크립트
- `install.ps1` - 자동 설치 스크립트 (Windows PowerShell)

---

## 🚀 시작하기

### 방법 1: 자동 설치 (권장)

PowerShell에서 다음 명령을 실행하세요:

```powershell
.\install.ps1
```

### 방법 2: 수동 설치

#### 1단계: 의존성 설치
```bash
npm install
```

#### 2단계: 환경변수 설정
`.env.local` 파일을 생성하고 다음 내용을 입력:

```env
DB_HOST=localhost
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=adventistcho
```

#### 3단계: 개발 서버 실행
```bash
npm run dev
```

#### 4단계: 데이터베이스 초기화
브라우저에서 접속:
```
http://localhost:3000/api/bonus-agenda/setup
```

#### 5단계: 시스템 사용
메인 페이지 접속:
```
http://localhost:3000
```

---

## 📚 문서 읽기 순서

처음 시작하시는 분들을 위한 추천 순서:

1. **`QUICKSTART.md`** ⭐ (5분)
   - 가장 빠르게 시작하는 방법
   - 단계별 설치 가이드

2. **`README.md`** (10분)
   - 프로젝트 개요
   - 주요 기능 소개
   - 기본 사용법

3. **`DEVELOPMENT_GUIDE.md`** (30분)
   - 상세한 개발 가이드
   - API 명세
   - 데이터베이스 구조
   - 페이지 구조
   - 주요 기능 설명

4. **`PROJECT_SUMMARY.md`** (10분)
   - 프로젝트 전체 요약
   - 아키텍처 다이어그램
   - 코드 통계

---

## 🎯 주요 기능

### 👤 일반 사용자
- ✅ 안건 제출
- ✅ 안건 수정/삭제
- ✅ 성과참여자 동적 추가
- ✅ 증빙자료 동적 추가
- ✅ 제출 상태 확인
- ✅ 관리자 의견 확인

### 👨‍💼 관리자
- ✅ 모든 안건 조회
- ✅ 안건 상태 변경
- ✅ 관리자 의견 작성
- ✅ 제출 기간 설정
- ✅ 회의록 생성
- ✅ 회의록 PDF 저장

---

## 🗄️ 데이터베이스

### 테이블 (3개)
1. **bonus_agendas** - 안건 정보
2. **bonus_agenda_settings** - 제출 기간 설정
3. **bonus_agenda_meetings** - 회의록

### 초기화 방법
```
POST http://localhost:3000/api/bonus-agenda/setup
```

---

## 🔧 기술 스택

- **프론트엔드**: Next.js 14, React 18, TypeScript
- **스타일링**: Tailwind CSS
- **백엔드**: Next.js API Routes
- **데이터베이스**: MySQL
- **인증**: 세션 기반

---

## 📦 주요 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린터 실행
npm run lint
```

---

## 🌐 주요 URL

| 페이지 | URL |
|--------|-----|
| 메인 페이지 | `http://localhost:3000` |
| 안건 페이지 | `http://localhost:3000/bonus-agenda` |
| 관리자 페이지 | `http://localhost:3000/bonus-agenda/admin` |
| DB 초기화 | `http://localhost:3000/api/bonus-agenda/setup` |

---

## 🐛 문제 해결

### 데이터베이스 연결 오류
- `.env.local` 파일의 DB 정보 확인
- MySQL 서버 실행 확인
- 데이터베이스 생성 확인

### 포트 충돌
```bash
npm run dev -- -p 3001
```

### 의존성 오류
```bash
rm -rf node_modules package-lock.json
npm install
```

---

## 📞 지원

### 문서
- 📖 README.md
- 📘 DEVELOPMENT_GUIDE.md
- 🚀 QUICKSTART.md
- 📊 PROJECT_SUMMARY.md

### 문의
개발팀 또는 시스템 관리자에게 문의하세요.

---

## ✅ 체크리스트

시작하기 전에 확인하세요:

- [ ] Node.js 18+ 설치
- [ ] MySQL 5.7+ 설치 및 실행
- [ ] `.env.local` 파일 생성 및 DB 정보 입력
- [ ] `npm install` 실행 완료
- [ ] 개발 서버 실행 (`npm run dev`)
- [ ] 데이터베이스 초기화 완료
- [ ] 메인 페이지 접속 확인

---

## 🎊 준비 완료!

모든 파일이 준비되었습니다. 위의 **시작하기** 섹션을 따라 시스템을 실행해보세요!

**행운을 빕니다!** 🚀

---

**다음 단계**: [QUICKSTART.md](./QUICKSTART.md) 파일을 읽고 시작하세요!
