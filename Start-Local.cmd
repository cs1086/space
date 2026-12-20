@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 goto :install
node -e "const [major,minor]=process.versions.node.split('.').map(Number);process.exit((major===22&&minor>=13)||(major===23&&minor>=4)||major>=24?0:1)"
if errorlevel 1 goto :install
chcp 65001 >nul
echo Open the URL ending in /voyage/. Leave this window open during play.
echo This local world is only accessible on your computer.
node play\host.cjs --open %*
if errorlevel 1 pause
exit /b
:install
echo Hosting requires Node.js 22.13 or later (24+ recommended) from https://nodejs.org/
echo For offline play, open index.html in your browser.
pause
exit /b 1
