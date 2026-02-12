# 🚀 빠른 시작 가이드

## 1단계: 프로젝트 복제
```bash
# 프로젝트 디렉토리로 이동
cd "C:\Users\SYU\Documents\커서도전\성과상여금심의위원회"
```

## 2단계: 의존성 설치
```bash
npm install
```

## 3단계: 환경변수 설정

프로젝트 루트에 `.env.local` 파일을 생성하세요:

```env
# MySQL 데이터베이스 연결 정보
DB_HOST=localhost
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=adventistcho

# 선택사항: 기능 활성화 플래그
BONUS_AGENDA_ENABLED=true
```

## 4단계: 개발 서버 실행
```bash
npm run dev
```

서버가 시작되면 `http://localhost:3000` 에서 확인할 수 있습니다.

## 5단계: 데이터베이스 초기화

브라우저에서 다음 URL에 접속하여 데이터베이스 테이블을 생성하세요:
```
http://localhost:3000/api/bonus-agenda/setup
```

또는 PowerShell에서:
```powershell
Invoke-WebRequest -Uri "http://localhost:3000/api/bonus-agenda/setup" -Method POST
```

성공하면 다음과 같은 응답을 받습니다:
```json
{
  "success": true,
  "message": "데이터베이스 테이블이 성공적으로 생성되었습니다."
}
```

## 6단계: 시스템 사용

### 일반 사용자로 테스트:
1. 메인 페이지(`http://localhost:3000`)에서 "안건 제출하기" 클릭
2. 안건 작성 및 제출
3. 제출한 안건 상태 확인

### 관리자로 테스트:
1. 안건 페이지에서 "관리자 페이지로 이동" 클릭
2. **안건 관리 탭**: 안건 상태 변경 및 의견 작성
3. **제출 기간 설정 탭**: 제출 기간 설정
4. **회의록 관리 탭**: 회의록 생성 및 PDF 저장

## 🔧 문제 해결

### 데이터베이스 연결 오류
- `.env.local` 파일의 DB 연결 정보가 정확한지 확인
- MySQL 서버가 실행 중인지 확인
- 데이터베이스가 생성되어 있는지 확인

### 포트 충돌
다른 포트를 사용하려면:
```bash
npm run dev -- -p 3001
```

### 의존성 설치 오류
캐시를 삭제하고 다시 설치:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📦 프로덕션 빌드

```bash
# 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

## 📚 추가 문서

- [README.md](./README.md) - 프로젝트 개요 및 기능 소개
- [DEVELOPMENT_GUIDE.md](./DEVELOPMENT_GUIDE.md) - 상세 개발 가이드

## 💡 주요 URL

- **메인 페이지**: `http://localhost:3000`
- **안건 페이지**: `http://localhost:3000/bonus-agenda`
- **관리자 페이지**: `http://localhost:3000/bonus-agenda/admin`
- **데이터베이스 설정**: `http://localhost:3000/api/bonus-agenda/setup`

## 🎯 다음 단계

1. ✅ 데이터베이스 초기화 완료
2. ✅ 제출 기간 설정 (관리자 페이지)
3. ✅ 안건 제출 테스트
4. ✅ 회의록 생성 테스트

---

**모든 준비가 완료되었습니다! 🎉**
