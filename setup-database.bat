@echo off
echo ========================================
echo Portfolio Website - Database Setup
echo ========================================
echo.

echo Creating database...
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS portfolio_db;"

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ Database created successfully!
    echo.
    echo Next steps:
    echo 1. Start backend: cd backend ^&^& mvnw.cmd spring-boot:run
    echo 2. Start frontend: cd frontend ^&^& npm start
    echo 3. Register admin: See QUICK_START.md
    echo.
) else (
    echo.
    echo ❌ Error creating database
    echo Please check:
    echo - MySQL is running
    echo - Root password is correct
    echo.
)

pause
