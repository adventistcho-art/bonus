# 🚨 긴급 수정 가이드

## 현재 상태
✅ 서버 실행됨 (http://localhost:3001)  
❌ 데이터베이스 연결 안 됨  
❌ .env.local 파일 필요

## 즉시 해결 방법

### 1단계: .env.local 파일 생성

프로젝트 루트 폴더에서 다음 파일을 생성하세요:

**파일명**: `.env.local`

**내용**:
```env
# MySQL 데이터베이스 연결 정보
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=test

# 선택사항
BONUS_AGENDA_ENABLED=true
```

#### Windows 탐색기에서 만들기:
1. 프로젝트 폴더를 엽니다
2. 빈 공간에서 우클릭 → **새로 만들기** → **텍스트 문서**
3. 이름을 `.env.local`로 변경 (확장자 포함!)
4. 위 내용을 복사해서 붙여넣고 저장

#### CMD에서 만들기:
```cmd
echo # MySQL 데이터베이스 연결 정보 > .env.local
echo DB_HOST=localhost >> .env.local
echo DB_USER=root >> .env.local
echo DB_PASSWORD= >> .env.local
echo DB_NAME=test >> .env.local
```

### 2단계: 데이터베이스 설정 변경

`.env.local` 파일에서 다음 정보를 **실제 DB 정보**로 변경하세요:

```env
DB_HOST=localhost          # MySQL 서버 주소
DB_USER=your_username      # MySQL 사용자명 (예: root)
DB_PASSWORD=your_password  # MySQL 비밀번호
DB_NAME=your_database      # 사용할 데이터베이스명
```

### 3단계: 서버 재시작

`.env.local` 파일을 만든 후:

1. 현재 실행 중인 서버를 **Ctrl+C**로 종료
2. 다시 실행:
```cmd
npm run dev
```

### 4단계: 데이터베이스 초기화

브라우저에서:
```
http://localhost:3001/api/bonus-agenda/setup
```

성공 메시지가 나오면 완료!

### 5단계: 메인 페이지 접속

```
http://localhost:3001
```

---

## 📝 MySQL이 없는 경우

MySQL을 먼저 설치해야 합니다:

### MySQL 설치 방법

1. **MySQL 다운로드**: https://dev.mysql.com/downloads/mysql/
2. MySQL Installer 실행
3. "Developer Default" 선택
4. root 비밀번호 설정 (기억하세요!)
5. 설치 완료 후 MySQL Workbench 실행
6. 새 데이터베이스 생성:
   ```sql
   CREATE DATABASE bonus_agenda;
   ```

7. `.env.local` 파일에 설정:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=설정한_비밀번호
   DB_NAME=bonus_agenda
   ```

---

## ❓ 여전히 안 되는 경우

### 에러: "Cannot connect to MySQL"
- MySQL 서버가 실행 중인지 확인
- Windows 서비스에서 "MySQL80" 실행 확인

### 에러: "Access denied"
- `.env.local`의 사용자명/비밀번호 확인
- MySQL Workbench에서 접속 테스트

### 에러: "Unknown database"
- 데이터베이스가 생성되었는지 확인
- MySQL Workbench에서 데이터베이스 생성

---

## 🎯 체크리스트

- [ ] `.env.local` 파일 생성
- [ ] DB 접속 정보 입력
- [ ] MySQL 서버 실행 중
- [ ] 데이터베이스 생성됨
- [ ] 서버 재시작
- [ ] `/api/bonus-agenda/setup` 접속하여 테이블 생성
- [ ] 메인 페이지 접속

---

**모든 단계를 완료하면 시스템이 정상 작동합니다!** 🎉
