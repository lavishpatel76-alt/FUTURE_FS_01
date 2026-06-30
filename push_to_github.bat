@echo off
SETLOCAL EnableDelayedExpansion
cls
echo =======================================================
echo              GitHub Repository Push Script             
echo =======================================================
echo.

:: Check if git is installed
where git >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Git is not installed or not in your PATH.
    echo Please install Git and try again.
    pause
    exit /b 1
)

:: Define repo URL
set "REPO_URL=https://github.com/lavishpatel76-alt/FUTURE_FS_01"

echo [1/5] Checking Git repository initialization...
if not exist .git (
    echo Git repository not found. Initializing new repository...
    git init
    if %ERRORLEVEL% neq 0 (
        echo [ERROR] Failed to initialize Git repository.
        pause
        exit /b 1
    )
) else (
    echo Git repository already initialized.
)
echo.

echo [2/5] Configuring remote origin to:
echo %REPO_URL%
:: Remove origin if it already exists to avoid conflict
git remote remove origin >nul 2>nul
git remote add origin %REPO_URL%
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Failed to set remote origin.
    pause
    exit /b 1
)
echo Remote origin configured successfully.
echo.

echo [3/5] Staging files...
git add .
if %ERRORLEVEL% neq 0 (
    echo [ERROR] Failed to stage files.
    pause
    exit /b 1
)
echo Files staged successfully.
echo.

echo [4/5] Committing changes...
:: Ask for custom commit message or use default
set /p commit_msg="Enter commit message (Press Enter for default 'Initial commit'): "
if "%commit_msg%"=="" set "commit_msg=Initial commit"

git commit -m "%commit_msg%"
if %ERRORLEVEL% neq 0 (
    :: It might be that there is nothing to commit, which is fine
    echo No new changes to commit or commit succeeded.
) else (
    echo Changes committed successfully.
)
echo.

echo [5/5] Pushing to GitHub (main branch)...
git branch -M main
git push -u origin main
if %ERRORLEVEL% neq 0 (
    echo.
    echo [ERROR] Push failed. 
    echo Please check if the repository exists on GitHub, and if you have write access / are logged in.
    echo If this is an existing repository with commits, you might need to pull first:
    echo 'git pull origin main --rebase' and then run this script again.
) else (
    echo.
    echo =======================================================
    echo          Successfully pushed to GitHub!                
    echo =======================================================
)
echo.
pause
