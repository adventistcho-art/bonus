# GitHub 업로드 및 서버 배포 가이드

이 가이드는 프로젝트를 GitHub에 업로드하고 서버에 배포하는 방법을 설명합니다.

## 1단계: GitHub에 저장하기

### 1-1. Git 초기화 및 커밋

프로젝트 폴더에서 **명령 프롬프트(CMD)** 또는 **Git Bash**를 열고 다음 명령어를 실행하세요:

```bash
# Git 초기화
git init

# 모든 파일 추가
git add .

# 첫 번째 커밋
git commit -m "Initial commit: 성과상여금 심의 시스템"
```

### 1-2. GitHub 저장소 생성

1. https://github.com 에 로그인
2. 오른쪽 상단 "+" 버튼 클릭 → "New repository" 선택
3. Repository 이름 입력 (예: `bonus-agenda-system`)
4. Public 또는 Private 선택
5. "Create repository" 클릭

### 1-3. GitHub에 푸시

GitHub에서 생성한 저장소의 URL을 복사한 후:

```bash
# 원격 저장소 추가 (YOUR_USERNAME을 본인 GitHub 아이디로 변경)
git remote add origin https://github.com/YOUR_USERNAME/bonus-agenda-system.git

# main 브랜치로 변경 (최신 Git 관례)
git branch -M main

# GitHub에 푸시
git push -u origin main
```

**주의:** GitHub에 처음 푸시할 때 로그인이 필요합니다.

---

## 2단계: 서버에 배포하기

### 방법 1: Vercel (가장 쉬움, 무료) ⭐ 추천

Vercel은 Next.js를 만든 회사에서 제공하는 무료 호스팅 서비스입니다.

1. https://vercel.com 접속
2. "Sign Up" → "Continue with GitHub" 선택
3. "Import Project" 클릭
4. GitHub에서 업로드한 저장소 선택
5. "Deploy" 클릭
6. 자동으로 빌드 및 배포 완료! (약 2-3분 소요)

**배포 완료 후:**
- Vercel이 제공하는 URL로 바로 접속 가능 (예: https://your-project.vercel.app)
- GitHub에 새 코드를 푸시하면 자동으로 재배포됨

### 방법 2: 일반 Linux 서버 (VPS, AWS, Azure 등)

#### 2-1. 서버 준비 (Ubuntu 기준)

```bash
# Node.js 설치 (18.x 이상)
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Git 설치
sudo apt-get install git

# PM2 설치 (프로세스 관리자)
sudo npm install -g pm2
```

#### 2-2. 프로젝트 클론 및 실행

```bash
# 프로젝트 클론
git clone https://github.com/YOUR_USERNAME/bonus-agenda-system.git
cd bonus-agenda-system

# 의존성 설치
npm install

# 프로덕션 빌드
npm run build

# PM2로 실행
pm2 start npm --name "bonus-system" -- start

# 서버 재시작 시 자동 실행 설정
pm2 startup
pm2 save
```

#### 2-3. Nginx 설정 (포트 포워딩)

```bash
# Nginx 설치
sudo apt-get install nginx

# Nginx 설정 파일 생성
sudo nano /etc/nginx/sites-available/bonus-system
```

다음 내용 입력:

```nginx
server {
    listen 80;
    server_name your-domain.com;  # 도메인 또는 서버 IP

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
# 설정 활성화
sudo ln -s /etc/nginx/sites-available/bonus-system /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### 2-4. 방화벽 설정

```bash
# 80 포트 열기
sudo ufw allow 80
sudo ufw allow 443  # HTTPS를 사용할 경우
```

### 방법 3: Docker 사용

#### 3-1. Dockerfile 생성

프로젝트 루트에 `Dockerfile` 생성:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

#### 3-2. Docker 이미지 빌드 및 실행

```bash
# 이미지 빌드
docker build -t bonus-system .

# 컨테이너 실행
docker run -d -p 3000:3000 --name bonus-system bonus-system
```

---

## 3단계: 코드 업데이트 방법

### 로컬에서 수정 후 GitHub 업로드

```bash
# 변경사항 추가
git add .

# 커밋
git commit -m "설명: 무엇을 변경했는지"

# 푸시
git push origin main
```

### Vercel 사용 시
- GitHub에 푸시하면 자동으로 재배포됨

### 일반 서버 사용 시

```bash
# 서버에 SSH 접속 후
cd bonus-agenda-system

# 최신 코드 가져오기
git pull origin main

# 의존성 업데이트 (필요한 경우)
npm install

# 재빌드
npm run build

# 애플리케이션 재시작
pm2 restart bonus-system
```

---

## 주의사항

### 1. 환경 변수
실제 배포 시 민감한 정보는 환경 변수로 관리하세요.

`.env.local` 파일 생성 (Git에는 업로드하지 않음):
```env
DATABASE_URL=your_database_url
SECRET_KEY=your_secret_key
```

### 2. 데이터베이스
현재는 메모리 DB를 사용하고 있어 서버 재시작 시 데이터가 사라집니다.
실제 운영 환경에서는 MySQL, PostgreSQL 등을 사용하세요.

### 3. HTTPS 설정 (권장)
Let's Encrypt를 사용한 무료 SSL 인증서:

```bash
sudo apt-get install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## 문제 해결

### Git 초기화가 안 될 때
```bash
# 관리자 권한으로 CMD 실행 후
cd "C:\Users\SYU\Documents\커서도전\bonus"
git init
```

### 포트가 이미 사용 중일 때
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID번호> /F

# Linux
sudo lsof -i :3000
sudo kill -9 <PID>
```

### npm install 실패 시
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
```

---

## 추가 참고 자료

- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)
- [Vercel 문서](https://vercel.com/docs)
- [PM2 문서](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [Nginx 문서](https://nginx.org/en/docs/)

---

## 도움이 필요하신가요?

배포 중 문제가 발생하면:
1. 에러 메시지를 정확히 확인
2. GitHub Issues에 질문 등록
3. 관련 로그 파일 확인 (`pm2 logs` 또는 `vercel logs`)
