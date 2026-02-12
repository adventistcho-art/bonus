# 설치 및 실행 가이드

## ⚠️ 한글 경로 문제

현재 프로젝트가 한글 폴더명에 있어서 PowerShell에서 인식하지 못하고 있습니다.

## ✅ 해결 방법

### 방법 1: CMD에서 실행 (가장 간단)

1. Windows + R 키를 눌러 "실행" 창을 엽니다
2. `cmd`를 입력하고 Enter
3. 다음 명령어를 복사해서 붙여넣고 실행:

```cmd
cd /d "C:\Users\SYU\Documents\커서도전\성과상여금심의위원회"
npm install
npm run dev
```

4. 설치 완료 후 브라우저에서:
```
http://localhost:3000
```

### 방법 2: 탐색기에서 CMD 열기

1. Windows 탐색기에서 다음 폴더를 엽니다:
   ```
   C:\Users\SYU\Documents\커서도전\성과상여금심의위원회
   ```

2. 주소창을 클릭하고 `cmd`를 입력한 후 Enter

3. 다음 명령어 실행:
```cmd
npm install
npm run dev
```

### 방법 3: 영문 폴더로 이동 (권장)

한글 경로 문제를 완전히 해결하려면 프로젝트를 영문 경로로 이동:

1. Windows 탐색기에서 C:\Users\SYU\Documents 폴더를 엽니다

2. 새 폴더를 만듭니다: `projects` 또는 `workspace`

3. 현재 "성과상여금심의위원회" 폴더의 내용을 모두 복사해서
   `C:\Users\SYU\Documents\projects\bonus-agenda` 로 붙여넣기

4. CMD를 열고:
```cmd
cd C:\Users\SYU\Documents\projects\bonus-agenda
npm install
npm run dev
```

## 🚀 실행 순서

1. **의존성 설치** (최초 1회만):
```cmd
npm install
```

2. **개발 서버 실행**:
```cmd
npm run dev
```

3. **데이터베이스 초기화** (최초 1회만):
- 브라우저에서 접속: `http://localhost:3000/api/bonus-agenda/setup`

4. **시스템 사용**:
- 메인 페이지: `http://localhost:3000`

## 📝 환경변수 설정

`.env.local` 파일을 생성하고 다음 내용을 입력하세요:

```env
DB_HOST=localhost
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=adventistcho
```

## ❓ 문제 해결

### npm이 설치되어 있지 않다고 나오는 경우:
Node.js를 설치하세요: https://nodejs.org

### 포트가 이미 사용 중이라는 경우:
```cmd
npm run dev -- -p 3001
```

그러면 http://localhost:3001 로 접속하세요.

### 데이터베이스 연결 오류:
1. MySQL이 실행 중인지 확인
2. `.env.local` 파일의 DB 정보가 정확한지 확인
3. 데이터베이스가 생성되어 있는지 확인

## 📞 추가 도움말

자세한 내용은 다음 문서를 참조하세요:
- README.md
- QUICKSTART.md
- DEVELOPMENT_GUIDE.md
