# 성과상여금심의위원회 시스템 설치 스크립트

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "성과상여금심의위원회 시스템 설치" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 1. Node.js 버전 확인
Write-Host "[1/5] Node.js 버전 확인 중..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "✓ Node.js 버전: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ Node.js가 설치되어 있지 않습니다." -ForegroundColor Red
    Write-Host "  https://nodejs.org 에서 Node.js를 설치해주세요." -ForegroundColor Red
    exit 1
}

# 2. npm 버전 확인
Write-Host "[2/5] npm 버전 확인 중..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "✓ npm 버전: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "✗ npm이 설치되어 있지 않습니다." -ForegroundColor Red
    exit 1
}

# 3. 의존성 설치
Write-Host "[3/5] 의존성 설치 중..." -ForegroundColor Yellow
Write-Host "이 작업은 몇 분 정도 걸릴 수 있습니다..." -ForegroundColor Gray
npm install
if ($LASTEXITCODE -eq 0) {
    Write-Host "✓ 의존성 설치 완료" -ForegroundColor Green
} else {
    Write-Host "✗ 의존성 설치 실패" -ForegroundColor Red
    exit 1
}

# 4. .env.local 파일 확인
Write-Host "[4/5] 환경변수 파일 확인 중..." -ForegroundColor Yellow
if (Test-Path ".env.local") {
    Write-Host "✓ .env.local 파일이 이미 존재합니다." -ForegroundColor Green
} else {
    Write-Host "! .env.local 파일이 없습니다." -ForegroundColor Yellow
    Write-Host "  .env.local 파일을 생성하시겠습니까? (Y/N)" -ForegroundColor Yellow
    $response = Read-Host
    if ($response -eq "Y" -or $response -eq "y") {
        $envContent = @"
# MySQL 데이터베이스 연결 정보
DB_HOST=localhost
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=adventistcho

# 선택사항: 기능 활성화 플래그
BONUS_AGENDA_ENABLED=true
"@
        $envContent | Out-File -FilePath ".env.local" -Encoding UTF8
        Write-Host "✓ .env.local 파일이 생성되었습니다." -ForegroundColor Green
        Write-Host "  파일을 열어 데이터베이스 정보를 입력해주세요." -ForegroundColor Yellow
    } else {
        Write-Host "! .env.local 파일을 수동으로 생성해주세요." -ForegroundColor Yellow
    }
}

# 5. 완료
Write-Host "[5/5] 설치 완료!" -ForegroundColor Yellow
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "다음 단계:" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. .env.local 파일에서 데이터베이스 정보를 설정하세요." -ForegroundColor White
Write-Host "2. 개발 서버를 실행하세요:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Green
Write-Host ""
Write-Host "3. 브라우저에서 다음 URL로 데이터베이스를 초기화하세요:" -ForegroundColor White
Write-Host "   http://localhost:3000/api/bonus-agenda/setup" -ForegroundColor Green
Write-Host ""
Write-Host "4. 메인 페이지에 접속하세요:" -ForegroundColor White
Write-Host "   http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "자세한 내용은 README.md 또는 QUICKSTART.md를 참조하세요." -ForegroundColor Gray
Write-Host ""
