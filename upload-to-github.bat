@echo off
chcp 65001 >nul
echo ============================================
echo GitHub 업로드 자동화 스크립트
echo ============================================
echo.

REM 현재 디렉토리 확인
cd /d "%~dp0"
echo 현재 위치: %CD%
echo.

REM Git 초기화
echo [1/5] Git 초기화 중...
git init
if %errorlevel% neq 0 (
    echo 오류: Git 초기화 실패
    pause
    exit /b 1
)
echo ✓ Git 초기화 완료
echo.

REM 모든 파일 추가
echo [2/5] 파일 추가 중...
git add .
if %errorlevel% neq 0 (
    echo 오류: 파일 추가 실패
    pause
    exit /b 1
)
echo ✓ 파일 추가 완료
echo.

REM 커밋
echo [3/5] 커밋 생성 중...
git commit -m "Initial commit: 성과상여금 심의 시스템"
if %errorlevel% neq 0 (
    echo 오류: 커밋 실패
    pause
    exit /b 1
)
echo ✓ 커밋 완료
echo.

REM GitHub 저장소 URL 입력받기
echo [4/5] GitHub 저장소 설정
echo.
echo GitHub에서 새 저장소를 생성한 후,
echo 저장소 URL을 입력하세요.
echo 예: https://github.com/username/repository.git
echo.
set /p REPO_URL="GitHub 저장소 URL: "

if "%REPO_URL%"=="" (
    echo 오류: URL이 입력되지 않았습니다.
    pause
    exit /b 1
)

git remote add origin %REPO_URL%
if %errorlevel% neq 0 (
    echo 경고: 원격 저장소가 이미 설정되어 있을 수 있습니다.
    git remote set-url origin %REPO_URL%
)
echo ✓ 원격 저장소 설정 완료
echo.

REM 브랜치 변경 및 푸시
echo [5/5] GitHub에 업로드 중...
git branch -M main
git push -u origin main
if %errorlevel% neq 0 (
    echo 오류: 푸시 실패
    echo GitHub 로그인이 필요할 수 있습니다.
    pause
    exit /b 1
)
echo.
echo ============================================
echo ✓ GitHub 업로드 완료!
echo ============================================
echo.
echo 다음 단계:
echo 1. https://vercel.com 에 접속하여 배포
echo 2. 또는 서버에서 git clone으로 프로젝트 다운로드
echo.
echo 자세한 내용은 DEPLOYMENT_GUIDE.md 파일을 참고하세요.
echo.
pause
