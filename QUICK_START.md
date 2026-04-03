# École Excellence - Quick Start Guide

## 🚀 Starting All Services

### Option 1: Using Two Terminal Windows (Recommended)

#### Terminal 1 - Start Frontend
```bash
cd c:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance
npm run dev
```

**Expected Output:**
```
VITE v5.4.21 ready in 2194 ms
➜ Local: http://localhost:5173/
```

**Access:** Open browser → http://localhost:5173/

---

#### Terminal 2 - Start Backend
```bash
cd c:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance\backend
npm install  # Only needed first time
npm start
```

**Expected Output:**
```
Server running on port 5000
Environment: development
```

---

## ✅ Verify Everything is Working

### Check Frontend
```
Browser: http://localhost:5173/
Expected: School website with navigation menu
```

### Check Backend
```bash
# Using PowerShell
powershell -Command "Invoke-WebRequest -Uri http://localhost:5000/api/health"

# Expected Response
statusCode: 200
Content: {"status":"OK","timestamp":"..."}
```

---

## 🧪 Test All Forms

### 1. Contact Form
1. Go to http://localhost:5173/contact
2. Fill in the form:
   - Name: Your Name
   - Email: your-email@example.com
   - Subject: Test Subject
   - Message: Test message content
3. Click "Envoyer" (Send)
4. **Expected:** Green success message appears

### 2. Admission Form
1. Go to http://localhost:5173/admissions
2. Fill in the form with:
   - Parent Name: John Doe
   - Child Name: Jane Doe
   - Email: test@example.com
   - Phone: +212600000001
   - Grade: Primaire
3. Click "Soumettre la demande" (Submit Application)
4. **Expected:** Green success message appears

### 3. Newsletter Signup
1. Go to http://localhost:5173/
2. Scroll to "Restez informé" (Stay Informed) section
3. Enter email: newsletter@example.com
4. Click "S'inscrire à la newsletter" (Subscribe)
5. **Expected:** Blue success message appears

---

## 🎨 Available Pages

| Page | URL | Features |
|------|-----|----------|
| Home | http://localhost:5173/ | Hero, features, events, testimonials, newsletter |
| About | http://localhost:5173/about | School story and values |
| Academics | http://localhost:5173/academics | Programs and curriculum |
| Admissions | http://localhost:5173/admissions | Admission form with validation |
| Contact | http://localhost:5173/contact | Contact form integrated with API |
| Blog | http://localhost:5173/blog | Blog posts display |

---

## 🔌 API Testing

### Quick API Test Commands

```bash
# Health Check
powershell -Command "Invoke-WebRequest -Uri http://localhost:5000/api/health"

# Submit Contact
powershell -Command "Invoke-WebRequest -Uri http://localhost:5000/api/contacts -Method POST -ContentType 'application/json' -Body '{\"name\":\"Test\",\"email\":\"test@example.com\",\"subject\":\"Test\",\"message\":\"Test message\"}'"

# Subscribe to Newsletter
powershell -Command "Invoke-WebRequest -Uri http://localhost:5000/api/newsletter/subscribe -Method POST -ContentType 'application/json' -Body '{\"email\":\"test@example.com\",\"name\":\"Test User\"}'"

# Submit Admission
powershell -Command "Invoke-WebRequest -Uri http://localhost:5000/api/admissions -Method POST -ContentType 'application/json' -Body '{\"parentName\":\"Parent\",\"childName\":\"Child\",\"email\":\"test@example.com\",\"phone\":\"+212600000001\",\"grade\":\"primaire\"}'"
```

---

## 📁 Project Structure

```
website_created_by_claude_assistance/
├── src/
│   ├── components/
│   │   ├── Home.jsx
│   │   ├── Contact.jsx
│   │   ├── Admissions.jsx
│   │   ├── About.jsx
│   │   ├── Academics.jsx
│   │   ├── Blog.jsx
│   │   └── NewsletterSignup.jsx
│   ├── services/
│   │   └── api.js (Frontend-Backend API integration)
│   ├── App.jsx
│   └── main.jsx
├── backend/
│   ├── routes/
│   │   ├── auth.js
│   │   ├── admissions.js
│   │   ├── contacts.js
│   │   ├── newsletter.js
│   │   ├── blog.js
│   │   ├── events.js
│   │   └── testimonials.js
│   ├── database/
│   │   └── schema.sql
│   ├── server.js
│   ├── package.json
│   ├── .env (configuration)
│   ├── .env.example (template)
│   └── README.md
├── public/ (images and assets)
├── package.json
├── vite.config.js
└── TEST_REPORT.md (this document)
```

---

## 🔧 Troubleshooting

### Port Already in Use
If you get "address already in use" error:

```bash
# Find process using port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
powershell -Command "Stop-Process -Id PID -Force"
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
cd c:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance
rm -r node_modules
npm install

cd backend
rm -r node_modules
npm install
```

### Frontend Not Loading
- Clear browser cache (Ctrl+Shift+Delete)
- Check if Vite is running on port 5173
- Check browser console for errors (F12)

### Backend Not Responding
- Ensure Node.js is running: `npm start`
- Check if port 5000 is open
- Look for error messages in terminal

---

## 📊 API Response Examples

### Successful Contact Submission
```json
{
  "success": true,
  "message": "Message sent successfully (mock mode)",
  "contact": {
    "id": 1,
    "name": "Test User",
    "email": "test@example.com",
    "subject": "Test Subject",
    "createdAt": "2026-04-03T17:49:10.744Z"
  }
}
```

### Successful Newsletter Subscription
```json
{
  "success": true,
  "message": "Successfully subscribed to newsletter (mock mode)",
  "subscriber": {
    "id": 1775238559147,
    "email": "test@example.com",
    "name": "Test User",
    "subscribed_at": "2026-04-03T17:49:00.000Z"
  }
}
```

### Successful Admission Submission
```json
{
  "success": true,
  "message": "Admission application submitted successfully (mock mode)",
  "admission": {
    "id": 2,
    "parentName": "Test Parent",
    "childName": "Test Child",
    "email": "test@example.com",
    "grade": "primaire",
    "submittedAt": "2026-04-03T17:49:00.000Z"
  }
}
```

---

## 🎯 Features Checklist

- ✅ Professional school website design
- ✅ Responsive layout for mobile/tablet/desktop
- ✅ Contact form with validation and API integration
- ✅ Admissions form with detailed fields
- ✅ Newsletter subscription
- ✅ Blog posts section
- ✅ Events display
- ✅ Testimonials section
- ✅ Gallery with school photos
- ✅ Complete backend API
- ✅ Security middleware (Helmet, CORS, Rate Limiting)
- ✅ Input validation on all endpoints
- ✅ Error handling and user feedback
- ✅ Mock data storage for development

---

## 📞 Support

For issues or questions:
1. Check TEST_REPORT.md for detailed information
2. Review backend/README.md for API documentation
3. Check browser console (F12) for frontend errors
4. Check terminal output for backend errors

---

## 🎉 You're All Set!

**Everything is ready to use. Start both services and enjoy!**

- Frontend: http://localhost:5173/
- Backend: http://localhost:5000/api

Questions? See TEST_REPORT.md for comprehensive documentation.