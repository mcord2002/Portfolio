@echo off
echo ========================================
echo Starting Portfolio Backend
echo ========================================
echo.

cd backend

echo Building project...
call mvnw.cmd clean install -DskipTests

if %ERRORLEVEL% EQU 0 (
    echo.
    echo Starting Spring Boot application...
    echo Backend will run on: http://localhost:8080
    echo.
    call mvnw.cmd spring-boot:run
) else (
    echo.
    echo ❌ Build failed!
    echo Check the errors above.
    pause
)
