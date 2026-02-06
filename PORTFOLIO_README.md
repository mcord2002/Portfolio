# 🚀 Portfolio + Personal Brand Website with Admin Panel

## ✨ What You've Built

A complete **Portfolio & Personal Brand Website** with a powerful **Admin Panel**!

### 🎯 Features

#### 📱 Portfolio Website (Public)
- **Hero Section** - Eye-catching introduction with your photo
- **About Me** - Professional bio with skills showcase
- **Projects** - Display your work with images, tech stack, and links
- **Services** - Show what you offer to clients
- **Why Choose Me** - Build trust with key benefits
- **Testimonials** - Client feedback (when you have them)
- **Contact Form** - Let clients reach you easily
- **Footer** - Social links + Admin login button

#### 🔐 Admin Panel (Private)
- **Dashboard** - Statistics overview (projects, services, messages)
- **Projects Management** - Add, edit, delete projects
- **Services Management** - Manage your service offerings
- **Messages** - View and respond to contact form submissions
- **Testimonials** - Add/edit client testimonials
- **Profile Settings** - Update your personal information

---

## 🛠 Tech Stack

### Backend
- Spring Boot 4.0.0
- Java 17
- MySQL Database
- JPA/Hibernate
- REST APIs

### Frontend
- React 19.2.1
- React Router 7.10.1
- Modern CSS (Custom Portfolio Design)
- Axios for API calls

---

## 📥 Installation & Setup

### 1️⃣ Database Setup

Create MySQL database:
```sql
CREATE DATABASE portfolio_db;
```

Update `backend/src/main/resources/application.properties` if needed:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/portfolio_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### 2️⃣ Backend Setup

```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run
```

Backend will run on: **http://localhost:8080**

### 3️⃣ Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will run on: **http://localhost:3000**

---

## 🔑 First Time Setup

### Create Admin Account

Use Postman or curl to register your admin account:

```bash
POST http://localhost:8080/api/admin/register
Content-Type: application/json

{
    "name": "Menuwan Kalhara",
    "email": "menuwankalhara3@gmail.com",
    "password": "your_secure_password",
    "bio": "Passionate web developer focused on building clean, responsive and creative websites.",
    "skills": "React, MERN, Java, Spring Boot, MySQL, UI/UX",
    "linkedin": "mcode2002",
    "github": "mcode2002",
    "whatsapp": "0743179688"
}
```

### Login to Admin Panel

1. Go to: **http://localhost:3000/admin/login**
2. Enter your email and password
3. Start managing your portfolio!

---

## 📖 How to Use

### For Public Portfolio

1. Visit: **http://localhost:3000**
2. Your portfolio is live!
3. Share this link with clients

### For Admin Panel

1. Visit: **http://localhost:3000/admin/login**
2. Login with your credentials
3. Manage everything from the dashboard

---

## ✅ Admin Panel Features Guide

### 📊 Dashboard
- See total projects, services, messages
- View recent messages
- Quick stats overview

### 🧩 Projects
- **Add Project**: Title, description, tech stack, images, links
- **Featured**: Mark important projects
- **Edit/Delete**: Full CRUD control

### 🛠 Services
- **Add Service**: Title, description, emoji icon
- **Active/Inactive**: Control what shows on website
- **Edit/Delete**: Easy management

### 💬 Messages
- **View**: Read messages from contact form
- **Mark as Read**: Track which messages you've handled
- **Reply**: Email clients directly
- **Delete**: Remove spam

### ⭐ Testimonials
- **Add**: Client name, feedback, rating
- **Avatar**: Upload or use auto-generated
- **Active/Inactive**: Control visibility

### 👤 Profile
- **Update**: Your name, bio, skills
- **Social Links**: LinkedIn, GitHub, WhatsApp
- **Profile Image**: Change your photo

---

## 🌐 API Endpoints

### Public Endpoints
```
GET  /api/projects              - Get all projects
GET  /api/services              - Get active services
GET  /api/testimonials          - Get active testimonials
GET  /api/admin/public          - Get public profile
POST /api/messages              - Submit contact form
```

### Admin Endpoints (Protected)
```
POST /api/admin/login           - Admin login
POST /api/admin/register        - Register admin

GET  /api/dashboard/stats       - Dashboard statistics

POST   /api/projects            - Create project
PUT    /api/projects/{id}       - Update project
DELETE /api/projects/{id}       - Delete project

POST   /api/services            - Create service
PUT    /api/services/{id}       - Update service
DELETE /api/services/{id}       - Delete service

GET    /api/messages            - Get all messages
PUT    /api/messages/{id}/read  - Mark as read
DELETE /api/messages/{id}       - Delete message

POST   /api/testimonials        - Create testimonial
PUT    /api/testimonials/{id}   - Update testimonial
DELETE /api/testimonials/{id}   - Delete testimonial
```

---

## 🎨 Customization Tips

### Colors
Edit `frontend/src/componet/Portfolio/Portfolio.css`:
```css
:root {
    --primary-dark: #0F172A;
    --accent-color: #6366F1;  /* Change this! */
    --secondary: #22D3EE;
}
```

### Images
Replace placeholder images with your own:
- **Hero Image**: Update in Portfolio.js
- **Profile Image**: Update via Admin Panel

### Content
All content is managed via Admin Panel - no code changes needed!

---

## 🚀 Deployment Ready

### Frontend (Netlify/Vercel)
1. Build: `npm run build`
2. Deploy the `build` folder
3. Update API URLs in components

### Backend (Heroku/Railway)
1. Add MySQL database addon
2. Update `application.properties`
3. Deploy Spring Boot app

---

## 💡 Pro Tips

### For Freelancing Success:

1. **Add Real Projects** - Even small ones count!
2. **Update Regularly** - Keep content fresh
3. **Professional Photos** - Use good quality images
4. **Client Testimonials** - Ask satisfied clients
5. **SEO Friendly** - Add meta tags later

### Content Ideas:

**Projects to Add:**
- College projects (with good UI)
- Practice projects
- Clone websites
- Personal experiments

**Services to Offer:**
- Website Development
- Admin Panels
- E-commerce Sites
- Student Project Help
- Website Redesign
- Bug Fixes

### Marketing Your Portfolio:

📱 **WhatsApp Status**: Share portfolio link
📘 **Facebook/Instagram**: Post your work
💼 **LinkedIn**: Professional posts
🎯 **Fiverr/Upwork**: Link in profile
👥 **Local Businesses**: Direct outreach

---

## 🔒 Security Notes

⚠️ **Important for Production:**

1. **Hash Passwords** - Currently passwords are plain text (use BCrypt)
2. **JWT Tokens** - Implement proper JWT authentication
3. **CORS** - Configure properly for production
4. **Environment Variables** - Don't commit passwords
5. **HTTPS** - Use SSL certificates

---

## 🆘 Troubleshooting

### Backend won't start?
- Check if MySQL is running
- Verify database credentials
- Check port 8080 is free

### Frontend won't connect?
- Verify backend is running on port 8080
- Check CORS settings
- Look at browser console for errors

### Can't login to admin?
- Verify admin account was created
- Check email/password spelling
- Check browser console for errors

---

## 📞 Your Contact Info (Hardcoded in Footer)

- **Name**: Menuwan Kalhara
- **Email**: menuwankalhara3@gmail.com
- **WhatsApp**: 0743179688
- **LinkedIn**: mcode2002
- **GitHub**: mcode2002

---

## 🎯 Next Steps (Optional Enhancements)

1. **Image Upload** - Use Cloudinary for image hosting
2. **Email Notifications** - Get alerts for new messages
3. **Blog Section** - Write articles
4. **Resume Download** - Add PDF download
5. **Analytics** - Track visitors
6. **Dark Mode** - Theme switcher
7. **Multi-language** - Sinhala + English

---

## ✨ Final Words

**You now have a PROFESSIONAL portfolio that:**
✅ Makes you look serious and credible
✅ Works 24/7 as your digital salesperson
✅ Easy to update without touching code
✅ Perfect for freelancing and job hunting

**This is NOT just a "nice to have" - this is a POWER MOVE! 💪**

Share it everywhere. Update it regularly. Let it work for you!

---

## 📄 License

This is your personal portfolio. Own it, customize it, make it yours!

---

**Built with ❤️ by Menuwan Kalhara**

Need help? Check the code or contact via email!
