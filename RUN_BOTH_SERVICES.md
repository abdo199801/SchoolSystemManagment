# 🚀 Running Frontend & Backend Together

This guide shows you **3 different ways** to run both services simultaneously.

---

## ⚡ Method 1: Automated Startup Scripts (RECOMMENDED)

### Option A: PowerShell Script (Windows)

1. **Navigate to the project root**
   ```powershell
   cd C:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance
   ```

2. **Run the startup script**
   ```powershell
   .\start-all.ps1
   ```

3. **What it does:**
   - ✅ Closes any existing services on ports 5000 & 5173
   - ✅ Opens backend in a new Terminal window
   - ✅ Opens frontend in a new Terminal window
   - ✅ Shows clear status messages

4. **Stop the services:**
   - Press `Ctrl+C` in each terminal, or close the windows

---

### Option B: Batch Script (Windows CMD)

1. **Navigate to the project root**
   ```cmd
   cd C:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance
   ```

2. **Run the startup script**
   ```cmd
   start-all.bat
   ```

3. **What it does:**
   - ✅ Closes any existing services on ports 5000 & 5173
   - ✅ Opens backend in a new CMD window
   - ✅ Opens frontend in a new CMD window
   - ✅ Shows startup information

4. **Stop the services:**
   - Type `exit` in each window, or close them

---

## 🔧 Method 2: Using npm with concurrently

If you have `concurrently` installed (we added it to package.json):

### From Project Root:

```bash
npm install
npm start
```

This runs **both services in the same terminal**:
- Frontend on port 5173
- Backend on port 5000

**Pros:**
- Single terminal window
- Can see both logs at once
- Stop both with single `Ctrl+C`

**Cons:**
- Harder to read with mixed logs
- Need to scroll to see all messages

---

## 📂 Method 3: Manual Startup (Two Terminals)

### Terminal 1 - Backend

```bash
cd C:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance\backend
npm start
```

**Expected output:**
```
✅ Server running on port 5000
✅ Environment: development
```

### Terminal 2 - Frontend

```bash
cd C:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance
npm run dev
```

**Expected output:**
```
  VITE v5.x.x  ready in 1234 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

---

## ✅ Verification Checklist

Once both services are running:

| Service | Check | Expected |
|---------|-------|----------|
| **Backend** | `curl http://localhost:5000/api/health` | `{"status":"OK"}` |
| **Frontend** | Open http://localhost:5173 | School website loads |
| **API** | Contact form submits | 201 Created response |
| **API** | Newsletter signup | 201 Created response |
| **API** | Admission form | 201 Created response |

---

## 🐛 Troubleshooting

### Port 5000 Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solution 1 - Using PowerShell:**
```powershell
# Kill process on port 5000
$process = Get-NetTCPConnection -LocalPort 5000 | Select-Object -ExpandProperty OwningProcess
Stop-Process -Id $process -Force
```

**Solution 2 - Using CMD:**
```cmd
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Solution 3 - Change port in backend:**
Edit `backend/.env`:
```env
PORT=5001
```

---

### Port 5173 Already in Use

**Problem:** `error: listen EADDRINUSE: address already in use :::5173`

**Solution 1 - Using PowerShell:**
```powershell
$process = Get-NetTCPConnection -LocalPort 5173 | Select-Object -ExpandProperty OwningProcess
Stop-Process -Id $process -Force
```

**Solution 2 - Vite will auto-use next available port (usually 5174)**

---

### Services Not Starting

**Check Node.js installation:**
```bash
node --version
npm --version
```

**Reinstall dependencies:**
```bash
cd C:\Users\ABDELLAH\Desktop\website_created_by_claude_assistance
npm install
cd backend
npm install
```

---

### Frontend Can't Reach Backend API

**Problem:** Network errors in browser console

**Solution:**
1. Verify backend is running on port 5000
2. Check `src/services/api.js` has correct API URL
3. Ensure CORS is enabled in backend

Verify with:
```powershell
curl http://localhost:5000/api/health
```

---

## 📊 Process Monitor

### Check which services are running:

**PowerShell:**
```powershell
# Check port 5000 (backend)
Get-NetTCPConnection -LocalPort 5000 -ErrorAction SilentlyContinue

# Check port 5173 (frontend)
Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue
```

**CMD:**
```cmd
netstat -ano | findstr :5000
netstat -ano | findstr :5173
```

---

## 🎯 Recommended Workflow

1. **First Time Setup:**
   ```bash
   npm install              # Install root dependencies
   cd backend
   npm install              # Install backend dependencies
   cd ..
   ```

2. **Daily Usage:**
   - Use **Method 1** (start-all.ps1 or start-all.bat) - fastest & cleanest
   - Or keep two terminals open with Method 3

3. **Development:**
   - Backend auto-reloads: Use `npm --prefix backend dev` (uses nodemon)
   - Frontend auto-reloads: Vite watches for changes automatically

4. **Testing APIs:**
   - Use VS Code REST Client extension, or
   - Use PowerShell Invoke-WebRequest, or
   - Use Postman desktop app

---

## 📋 Available npm Scripts

From project root:

```bash
npm start           # Run both services with concurrently
npm run dev         # Frontend only
npm run dev:all     # Frontend + backend with auto-reload
npm run build       # Build frontend for production
npm run backend     # Backend only
npm run backend:dev # Backend with nodemon (auto-reload)
```

From backend directory:

```bash
cd backend
npm start           # Start backend (production mode)
npm run dev         # Start backend (development with nodemon)
npm test            # Run tests
npm run test-api    # Run API test suite
```

---

## 🌐 Service URLs

Once running:

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health
- **Contact API:** POST http://localhost:5000/api/contacts
- **Newsletter API:** POST http://localhost:5000/api/newsletter/subscribe
- **Admissions API:** POST http://localhost:5000/api/admissions

---

## ⚙️ Environment Files

### Root (.env in backend directory)

```env
PORT=5000
NODE_ENV=development
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=ecole_excellence
POSTGRES_USER=postgres
POSTGRES_PASSWORD=yourpassword
JWT_SECRET=your-jwt-secret-here
ADMIN_EMAIL=admin@ecoleexcellence.com
```

---

## 🚢 Production Deployment

When deploying:

1. **Backend on separate server:**
   ```bash
   npm install
   npm start
   ```

2. **Frontend on CDN/static hosting:**
   ```bash
   npm install
   npm run build
   # Deploy `/dist` folder contents
   ```

3. **Update API URL:**
   - Change `localhost:5000` to your production domain

---

## 📞 Need Help?

Refer to these files:
- [QUICK_START.md](./QUICK_START.md) - Getting started guide
- [TEST_REPORT.md](./TEST_REPORT.md) - Testing documentation
- [ARCHITECTURE.md](./ARCHITECTURE.md) - System architecture
- [backend/README.md](./backend/README.md) - Backend documentation

---

**Happy coding! 🎉**

Generated: April 3, 2026  
Last Updated: April 3, 2026
