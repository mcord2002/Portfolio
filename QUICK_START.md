# Quick Start Guide

## Step 1: Database Setup

1. Open MySQL Workbench or MySQL command line
2. Run the following command:
```sql
CREATE DATABASE portfolio_db;
```

Or run the provided script:
```bash
mysql -u root -p < database_setup.sql
```

## Step 2: Start Backend

```bash
cd backend
mvnw.cmd spring-boot:run
```

Wait for message: "Started BackendApplication"

## Step 3: Register Admin (First Time Only)

Open Postman or use curl:

```bash
curl -X POST http://localhost:8080/api/admin/register ^
  -H "Content-Type: application/json" ^
  -d "{\"name\":\"Menuwan Kalhara\",\"email\":\"menuwankalhara3@gmail.com\",\"password\":\"yourpassword\",\"bio\":\"Passionate web developer\",\"skills\":\"React, MERN, Java\",\"linkedin\":\"mcode2002\",\"github\":\"mcode2002\",\"whatsapp\":\"0743179688\"}"
```

## Step 4: Start Frontend

Open new terminal:

```bash
cd frontend
npm install
npm start
```

Browser will open automatically at http://localhost:3000

## Step 5: Login to Admin

1. Go to: http://localhost:3000/admin/login
2. Email: menuwankalhara3@gmail.com
3. Password: yourpassword (what you set in Step 3)

## Step 6: Add Content

1. Add your projects
2. Add services
3. Update your profile
4. Add testimonials (optional)

## That's it! 🚀

Your portfolio is now live at: http://localhost:3000

---

## Troubleshooting

**Backend won't start?**
- Make sure MySQL is running
- Check database name is "portfolio_db"
- Verify password in application.properties

**Frontend shows connection error?**
- Make sure backend is running on port 8080
- Check browser console for errors

**Can't login?**
- Make sure you registered admin account (Step 3)
- Check email/password spelling
- Look at backend logs for errors

---

## Production Checklist

Before deploying:

1. ✅ Change database password
2. ✅ Use environment variables
3. ✅ Enable HTTPS
4. ✅ Hash passwords (implement BCrypt)
5. ✅ Add JWT authentication
6. ✅ Configure CORS properly
7. ✅ Add your real content
8. ✅ Test all features

---

**Need help? Check PORTFOLIO_README.md for detailed documentation!**
