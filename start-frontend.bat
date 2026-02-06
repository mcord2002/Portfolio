@echo off
echo ========================================
echo Starting Portfolio Frontend
echo ========================================
echo.

cd frontend

if not exist "node_modules\" (
    echo Installing dependencies...
    call npm install
    echo.
)

echo Starting React development server...
echo Frontend will run on: http://localhost:3000
echo.

call npm start
