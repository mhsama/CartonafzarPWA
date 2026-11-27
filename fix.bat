@echo off
cd /d d:\Tss\CartonafzarPWA

echo stopping any running node processes...
taskkill /F /IM node.exe 2>nul

echo clearing vite cache...
rmdir /q /s node_modules\.vite 2>nul

echo installing dependencies if needed...
npm install 2>nul

echo starting frontend dev server...
npm run dev

echo.
echo ==========================================
echo Frontend starting at http://localhost:5174
echo ==========================================
echo.
echo 1. Open your browser to http://localhost:5174
echo 2. Login with: mh / !Mh@1253
echo 3. Navigate to /menu to see the tree menu
echo 4. Look for "Pub (Public/Master Data)" branch
echo ==========================================
pause
