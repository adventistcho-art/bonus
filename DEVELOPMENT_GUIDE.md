# 성과상여금심의위원회 안건 제출 시스템 개발 가이드

## 📋 목차
1. [시스템 개요](#시스템-개요)
2. [데이터베이스 구조](#데이터베이스-구조)
3. [API 엔드포인트](#api-엔드포인트)
4. [페이지 구조](#페이지-구조)
5. [주요 기능](#주요-기능)
6. [개발 과정](#개발-과정)

---

## 시스템 개요

### 목적
직원들이 성과상여금심의위원회에 안건을 제출하고, 관리자가 이를 관리하며 회의록을 작성할 수 있는 시스템

### 주요 사용자
- **일반 사용자**: 안건 제출, 수정, 삭제, 상태 확인
- **관리자**: 모든 안건 관리, 제출 기간 설정, 회의록 작성 및 PDF 저장

### 기술 스택
- **프론트엔드**: Next.js 14, React, TypeScript, Tailwind CSS
- **백엔드**: Next.js API Routes
- **데이터베이스**: MySQL
- **인증**: 세션 기반 인증

---

## 데이터베이스 구조

### 1. bonus_agendas 테이블 (안건 정보)

```sql
CREATE TABLE IF NOT EXISTS bonus_agendas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(100) NOT NULL,
  username VARCHAR(100) NOT NULL,
  dept_name VARCHAR(255) NOT NULL,
  overview TEXT NOT NULL,
  decision_number VARCHAR(100),
  participants JSON NOT NULL,
  evidence_documents JSON NOT NULL,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  admin_comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_user (user_id),
  INDEX idx_status (status),
  INDEX idx_created (created_at)
)
```

**participants JSON 구조:**
```json
[
  {
    "deptName": "기획처",
    "position": "팀장",
    "name": "홍길동",
    "period": "2024.01-2024.12",
    "contribution": "프로젝트 총괄"
  }
]
```

**evidence_documents JSON 구조:**
```json
[
  {
    "no": 1,
    "title": "사업계획서",
    "fileName": "plan_2024.pdf"
  }
]
```

### 2. bonus_agenda_settings 테이블 (제출 기간 설정)

```sql
CREATE TABLE IF NOT EXISTS bonus_agenda_settings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  submission_start_date DATE,
  submission_end_date DATE,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by VARCHAR(100)
)
```

### 3. bonus_agenda_meetings 테이블 (회의록)

```sql
CREATE TABLE IF NOT EXISTS bonus_agenda_meetings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  meeting_number VARCHAR(50) NOT NULL,
  meeting_date DATE NOT NULL,
  meeting_location VARCHAR(255) NOT NULL,
  prayer_leader VARCHAR(100),
  attendees TEXT,
  agenda_ids JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by VARCHAR(100) NOT NULL,
  INDEX idx_meeting_date (meeting_date)
)
```

---

## API 엔드포인트

### 1. 인증 API

#### GET /api/auth/session
세션 정보를 조회합니다.

**응답 예시:**
```json
{
  "authenticated": true,
  "session": {
    "userId": "user123",
    "username": "홍길동",
    "role": "admin",
    "deptName": "기획처"
  }
}
```

### 2. 안건 CRUD API

#### GET /api/bonus-agenda
안건 목록을 조회합니다.
- 일반 사용자: 본인이 제출한 안건만 조회
- 관리자: 모든 안건 조회

#### POST /api/bonus-agenda
새로운 안건을 제출합니다.

**요청 본문:**
```json
{
  "deptName": "기획처",
  "overview": "성과 개요 내용",
  "decisionNumber": "2024-001",
  "participants": [...],
  "evidenceDocuments": [...]
}
```

#### PUT /api/bonus-agenda
안건을 수정합니다. (제출자 본인만 가능)

#### DELETE /api/bonus-agenda
안건을 삭제합니다. (제출자 본인만 가능)

**요청 본문:**
```json
{
  "id": 1
}
```

### 3. 관리자 안건 관리 API

#### PUT /api/bonus-agenda/admin
안건 상태를 변경하고 관리자 의견을 작성합니다. (관리자만)

**요청 본문:**
```json
{
  "id": 1,
  "status": "approved",
  "adminComment": "승인 완료"
}
```

### 4. 제출 기간 설정 API

#### GET /api/bonus-agenda/settings
현재 제출 기간 설정을 조회합니다.

**응답 예시:**
```json
{
  "submissionStartDate": "2024-01-01",
  "submissionEndDate": "2024-01-31"
}
```

#### POST /api/bonus-agenda/settings
제출 기간을 설정합니다. (관리자만)

**요청 본문:**
```json
{
  "submissionStartDate": "2024-01-01",
  "submissionEndDate": "2024-01-31"
}
```

### 5. 회의록 API

#### GET /api/bonus-agenda/meetings
회의록 목록을 조회합니다. (관리자만)

#### POST /api/bonus-agenda/meetings
새 회의록을 생성합니다. (관리자만)

**요청 본문:**
```json
{
  "meetingNumber": "2024-1차",
  "meetingDate": "2024-02-01",
  "meetingLocation": "본관 회의실",
  "prayerLeader": "홍길동",
  "attendees": "홍길동, 김철수, 이영희",
  "agendaIds": [1, 2, 3]
}
```

#### GET /api/bonus-agenda/meetings/[id]
특정 회의록의 상세 정보를 조회합니다. (관리자만)

---

## 페이지 구조

### 1. 메인 페이지 (/)
- 시스템 진입점
- "안건 제출하기" 버튼으로 안건 페이지 진입

### 2. 사용자 안건 페이지 (/bonus-agenda)
- 제출 기간 표시
- 안건 제출 모달
- 제출한 안건 목록 (상태별 표시)
- 안건 수정/삭제 기능
- 관리자는 "관리자 페이지로 이동" 버튼 표시

#### 주요 기능:
- 동적 폼 (참여자/증빙자료 추가/삭제)
- 제출 기간 확인 (관리자는 언제나 가능)
- 무한 리렌더링 방지 로직

### 3. 관리자 페이지 (/bonus-agenda/admin)
3개의 탭으로 구성:

#### 탭 1: 안건 관리
- 모든 안건 목록 표시
- 필터링 (전체/대기중/승인/거절)
- 상태 변경 및 의견 작성
- 상세정보 토글 (참여자/증빙자료)

#### 탭 2: 제출 기간 설정
- 제출 시작일 설정
- 제출 마감일 설정

#### 탭 3: 회의록 관리
- 기존 회의록 목록
- 새 회의록 생성 폼
- 승인된 안건 선택 (체크박스)

### 4. 회의록 페이지 (/bonus-agenda/meetings/[id])
- 회의 정보 표시
- 상정 안건 상세 정보
- PDF 저장 버튼 (window.print 활용)
- 인쇄용 스타일 적용

---

## 주요 기능

### 1. 세션 기반 인증
```typescript
const checkSession = async () => {
  const res = await fetch('/api/auth/session');
  const data = await res.json();
  
  if (!data.authenticated) {
    router.push('/');
    return;
  }
  
  setIsAdmin(data.session.role === 'admin');
};
```

### 2. 제출 기간 확인
```typescript
const checkSubmissionPeriod = async () => {
  const res = await fetch('/api/bonus-agenda/settings');
  const data = await res.json();
  
  const now = new Date();
  const start = new Date(data.submissionStartDate);
  const end = new Date(data.submissionEndDate);
  
  setIsWithinPeriod(now >= start && now <= end);
};
```

### 3. 동적 폼 필드 관리
```typescript
// 참여자 추가
const addParticipant = () => {
  setParticipants([...participants, {
    deptName: '',
    position: '',
    name: '',
    period: '',
    contribution: ''
  }]);
};

// 참여자 삭제
const removeParticipant = (index: number) => {
  setParticipants(participants.filter((_, i) => i !== index));
};
```

### 4. 무한 리렌더링 방지
```typescript
const [hasLoaded, setHasLoaded] = useState(false);

useEffect(() => {
  if (!hasLoaded && session && isPeriodChecked) {
    loadAgendas();
    setHasLoaded(true);
  }
}, [session, isPeriodChecked, hasLoaded]);
```

### 5. 안건 상태 관리
- `pending`: 대기중 (노란색)
- `approved`: 승인 (초록색)
- `rejected`: 거절 (빨간색)

---

## 개발 과정

### 1. 프로젝트 초기화
```bash
# Next.js 프로젝트 생성
npx create-next-app@latest --typescript --tailwind --app

# 의존성 설치
npm install mysql2
```

### 2. 데이터베이스 연결
- `lib/db.ts` 파일에 MySQL 연결 유틸리티 작성
- 환경변수로 DB 정보 관리

### 3. API 구현 순서
1. 세션 인증 API
2. 데이터베이스 설정 API
3. 안건 CRUD API
4. 관리자 API
5. 제출 기간 설정 API
6. 회의록 API

### 4. 페이지 구현 순서
1. 메인 페이지
2. 사용자 안건 페이지
3. 관리자 페이지
4. 회의록 페이지

### 5. 해결한 주요 이슈

#### 이슈 1: 무한 리렌더링
**문제**: useEffect 무한 루프로 인한 화면 깜빡임
**해결**: hasLoaded 플래그로 한 번만 실행되도록 제어

#### 이슈 2: JSON 파싱
**문제**: DB에서 가져온 JSON 문자열 처리
**해결**: typeof 체크 후 조건부 파싱

```typescript
const participants = typeof agenda.participants === 'string' 
  ? JSON.parse(agenda.participants) 
  : agenda.participants;
```

#### 이슈 3: 제출 기간 체크
**문제**: 관리자는 제출 기간과 무관하게 접근 가능해야 함
**해결**: canSubmit = isAdmin || isWithinPeriod

---

## 테스트 가이드

### 데이터베이스 초기화
```bash
# 1. 개발 서버 실행
npm run dev

# 2. 테이블 생성
curl -X POST http://localhost:3000/api/bonus-agenda/setup
```

### 일반 사용자 시나리오
1. 메인 페이지 접속
2. "안건 제출하기" 클릭
3. 안건 작성 및 제출
4. 상태 확인

### 관리자 시나리오
1. 안건 페이지에서 "관리자 페이지로 이동"
2. 안건 관리 탭에서 상태 변경
3. 제출 기간 설정
4. 회의록 생성 및 PDF 저장

---

## 커스터마이징 가이드

### 세션 통합
`app/api/auth/session/route.ts` 파일을 실제 세션 시스템에 맞게 수정하세요.

### 스타일 변경
Tailwind CSS를 사용하므로 `tailwind.config.ts`에서 테마를 커스터마이징할 수 있습니다.

### 추가 필드
데이터베이스 스키마와 TypeScript 인터페이스를 동시에 업데이트하세요.

---

## 참고 사항

1. **보안**: 모든 API는 세션 기반 인증 필수
2. **권한**: 관리자 전용 API는 `role === 'admin'` 체크
3. **JSON 필드**: participants와 evidence_documents는 MySQL JSON 타입
4. **날짜 형식**: ISO 8601 형식 (YYYY-MM-DD)
5. **상태 코드**:
   - 200: 성공
   - 401: 인증 실패
   - 403: 권한 없음
   - 404: 리소스 없음
   - 500: 서버 오류

---

## 문의

개발 관련 문의사항이나 버그 리포트는 개발팀에 문의하세요.
