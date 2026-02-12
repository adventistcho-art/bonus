# 🚀 빠른 시작 가이드 - GitHub 업로드 및 배포

## 📋 준비사항

1. ✅ GitHub 계정 (없으면 https://github.com 에서 무료 가입)
2. ✅ Git 설치 확인 (명령 프롬프트에서 `git --version` 입력)
   - 설치 안 되어 있으면: https://git-scm.com/download/win

---

## 🎯 방법 1: 자동 스크립트 사용 (가장 쉬움!)

### 1단계: GitHub에 새 저장소 만들기

1. https://github.com 로그인
2. 오른쪽 상단 `+` 버튼 클릭 → `New repository` 선택
3. Repository 이름 입력 (예: `bonus-system`)
4. `Public` 또는 `Private` 선택
5. **❗ 중요: "Add a README file" 체크 해제**
6. `Create repository` 클릭
7. 생성된 저장소 URL 복사 (예: `https://github.com/아이디/bonus-system.git`)

### 2단계: 스크립트 실행

1. 프로젝트 폴더에서 `upload-to-github.bat` 파일 **더블클릭**
2. 화면 안내에 따라 GitHub 저장소 URL 입력
3. GitHub 로그인 창이 나오면 로그인
4. 완료!

---

## 🎯 방법 2: 수동으로 실행 (고급 사용자)

프로젝트 폴더에서 **명령 프롬프트(CMD)** 또는 **Git Bash** 실행:

```bash
# 1. Git 초기화
git init

# 2. 모든 파일 추가
git add .

# 3. 커밋
git commit -m "Initial commit: 성과상여금 심의 시스템"

# 4. 원격 저장소 추가 (YOUR_URL을 실제 저장소 URL로 변경)
git remote add origin https://github.com/YOUR_USERNAME/bonus-system.git

# 5. 브랜치 변경
git branch -M main

# 6. 푸시
git push -u origin main
```

---

## 🌐 서버에 배포하기

### 옵션 A: Vercel (무료, 추천!) ⭐

**가장 쉽고 빠른 방법입니다!**

1. https://vercel.com 접속
2. `Sign Up` → `Continue with GitHub` 클릭
3. `Import Project` 클릭
4. 방금 만든 GitHub 저장소 선택
5. `Deploy` 클릭
6. 2~3분 후 배포 완료!

**장점:**
- ✅ 완전 무료
- ✅ 자동 HTTPS
- ✅ GitHub 푸시하면 자동 재배포
- ✅ 전 세계 CDN

### 옵션 B: 자체 서버 (리눅스)

서버에 SSH 접속 후:

```bash
# Node.js 설치
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Git 설치
sudo apt-get install git

# 프로젝트 클론
git clone https://github.com/YOUR_USERNAME/bonus-system.git
cd bonus-system

# 의존성 설치
npm install

# 빌드
npm run build

# PM2로 실행
sudo npm install -g pm2
pm2 start npm --name "bonus-system" -- start
pm2 startup
pm2 save
```

**Nginx 설정:**

```bash
sudo apt-get install nginx
sudo nano /etc/nginx/sites-available/bonus-system
```

다음 내용 입력:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/bonus-system /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## 🔄 코드 업데이트 하는 법

### 로컬에서 수정 후:

```bash
git add .
git commit -m "설명: 무엇을 바꿨는지"
git push origin main
```

### Vercel 사용 중이면:
- GitHub에 푸시하면 자동으로 재배포됨!

### 자체 서버 사용 중이면:
```bash
cd bonus-system
git pull origin main
npm install
npm run build
pm2 restart bonus-system
```

---

## ⚠️ 주의사항

### 1. 데이터베이스
현재는 **메모리 DB**를 사용 중입니다.
- 서버 재시작 시 데이터가 **사라집니다**
- 실제 운영 시 MySQL, PostgreSQL 등을 연동하세요

### 2. 환경 변수
민감한 정보는 환경 변수로 관리하세요.

Vercel에서:
1. 프로젝트 설정 → Environment Variables
2. 필요한 변수 추가

### 3. HTTPS
Vercel은 자동으로 HTTPS를 제공합니다.
자체 서버는 Let's Encrypt를 사용하세요:

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 🆘 문제 해결

### Git이 설치 안 되어 있다고 나올 때
- https://git-scm.com/download/win 에서 다운로드 후 설치

### "permission denied" 에러
- 명령 프롬프트를 **관리자 권한**으로 실행

### 포트 3000이 이미 사용 중
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [PID번호] /F

# 또는 다른 포트 사용
PORT=3001 npm start
```

### npm install 실패
```bash
# 캐시 삭제 후 재시도
npm cache clean --force
rm -rf node_modules
npm install
```

---

## 📚 추가 문서

- `DEPLOYMENT_GUIDE.md` - 상세한 배포 가이드
- `README.md` - 프로젝트 개요
- Next.js 공식 문서: https://nextjs.org/docs
- Vercel 공식 문서: https://vercel.com/docs

---

## ✅ 체크리스트

배포 전 확인사항:

- [ ] GitHub 계정 생성 완료
- [ ] Git 설치 완료
- [ ] GitHub에 새 저장소 생성
- [ ] `upload-to-github.bat` 실행 또는 수동 푸시
- [ ] Vercel 또는 서버 배포 완료
- [ ] 브라우저에서 접속 테스트
- [ ] 로그인 테스트 (admin/admin123)
- [ ] 안건 제출 테스트

---

**🎉 축하합니다! 배포가 완료되었습니다!**

문제가 있으면 DEPLOYMENT_GUIDE.md를 참고하거나 GitHub Issues에 질문을 남겨주세요.
