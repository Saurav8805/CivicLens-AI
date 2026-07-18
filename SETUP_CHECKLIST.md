# ✅ Setup Checklist - CivicLens AI

Follow this checklist to ensure everything is configured correctly.

---

## 📦 Step 1: Dependencies

### Frontend Dependencies
```bash
cd d:\NamasteDev\CivicLens-AI
npm install
```

**Expected output**: ✅ Packages installed successfully

### Backend Dependencies
```bash
cd backend
npm install
cd ..
```

**Expected output**: ✅ Backend packages installed

---

## 🗄️ Step 2: Supabase Configuration

### 2.1 Create Storage Bucket
- [ ] Go to Supabase Dashboard → Storage
- [ ] Create bucket named: `complaint-images`
- [ ] Set to **Public**
- [ ] File size limit: 10 MB

### 2.2 Run Database Schema
- [ ] Go to Supabase Dashboard → SQL Editor
- [ ] Open `supabase/schema.sql`
- [ ] Copy entire content
- [ ] Paste and run in SQL Editor
- [ ] Verify: ✅ Success message

### 2.3 Verify Tables Created
- [ ] Go to Table Editor
- [ ] Check tables exist:
  - ✅ `users`
  - ✅ `complaints`  
  - ✅ `departments`
- [ ] Check `departments` has 6 rows

---

## 🔑 Step 3: API Keys

### 3.1 Get Service Role Key
- [ ] Supabase Dashboard → Settings → API
- [ ] Copy **Service Role** key (not anon!)
- [ ] Add to `backend/.env`

### 3.2 Get Gemini API Key
- [ ] Visit: https://makersuite.google.com/app/apikey
- [ ] Create API Key
- [ ] Copy the key
- [ ] Add to `backend/.env`

---

## 📝 Step 4: Environment Files

### 4.1 Frontend: `.env.local`
```bash
# Check file exists
ls .env.local
```

Should contain:
```env
NEXT_PUBLIC_SUPABASE_URL=https://ynvmgolgrxgzzodurxpr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (your anon key)
NEXT_PUBLIC_API_URL=http://localhost:5000
```

- [ ] File exists: `.env.local`
- [ ] Has correct Supabase URL
- [ ] Has correct anon key
- [ ] Has API URL

### 4.2 Backend: `backend/.env`
```bash
# Check file exists
ls backend\.env
```

Should contain:
```env
PORT=5000
SUPABASE_URL=https://ynvmgolgrxgzzodurxpr.supabase.co
SUPABASE_SERVICE_KEY=eyJ... (your service role key)
GEMINI_API_KEY=AIza... (your Gemini key)
JWT_SECRET=civiclens_ai_secret_key_2024_namaste_dev_hackathon
```

- [ ] File exists: `backend/.env`
- [ ] Has correct Supabase URL
- [ ] Has Service Role key (NOT anon!)
- [ ] Has Gemini API key
- [ ] Has JWT secret

---

## 🚀 Step 5: Start Servers

### 5.1 Start Backend (Terminal 1)
```bash
cd backend
npm run dev
```

**Expected output**:
```
🚀 CivicLens AI Backend running on port 5000
📍 API: http://localhost:5000/api
```

- [ ] Backend starts without errors
- [ ] Shows "running on port 5000"
- [ ] No connection errors

### 5.2 Test Backend Health
```bash
# Open browser or use curl
http://localhost:5000/api/health
```

**Expected**: `{"status":"ok","message":"CivicLens AI Backend is running"}`

- [ ] Health endpoint responds
- [ ] Returns success status

### 5.3 Start Frontend (Terminal 2)
```bash
npm run dev
```

**Expected output**:
```
▲ Next.js 15.0.0
- Local: http://localhost:3000
✓ Ready in X seconds
```

- [ ] Frontend starts without errors
- [ ] Shows "Ready" message
- [ ] No compilation errors

---

## 🌐 Step 6: Test Application

### 6.1 Open Browser
```
http://localhost:3000
```

- [ ] Landing page loads
- [ ] No console errors
- [ ] Images and styles load correctly

### 6.2 Test Registration
1. Click "Get Started" or "Register"
2. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Password: test123456
   - Role: Citizen
3. Click "Create Account"

- [ ] Registration page loads
- [ ] Form works
- [ ] Can create account
- [ ] Redirects to login

### 6.3 Test Login
1. Go to Login page
2. Use credentials from registration
3. Click "Login"

- [ ] Login page loads
- [ ] Can login successfully
- [ ] Redirects to dashboard

### 6.4 Test Upload (Critical!)
1. Go to "Report Issue"
2. Allow location access
3. Upload a test image (pothole, garbage, etc.)
4. Click "Submit Complaint"

- [ ] Upload page loads
- [ ] Location captured (lat/lng shown)
- [ ] Can select image
- [ ] Image preview shows
- [ ] AI analyzes image (3-5 seconds)
- [ ] Shows results:
  - ✅ Category detected
  - ✅ Severity assigned
  - ✅ Department identified
  - ✅ Description generated

### 6.5 Test Map
1. Navigate to Map view
2. Check if complaint appears

- [ ] Map loads
- [ ] Markers appear
- [ ] Can click marker
- [ ] Popup shows details
- [ ] Filters work

### 6.6 Test Dashboard
1. Go to Dashboard
2. Check if complaint is listed

- [ ] Dashboard loads
- [ ] Statistics show correct counts
- [ ] Complaint appears in list
- [ ] Can see status

---

## 👨‍💼 Step 7: Test Admin Features

### 7.1 Create Admin Account
1. Logout
2. Register new account with role "Department Admin"
3. Login as admin

- [ ] Can create admin account
- [ ] Can login as admin
- [ ] Redirects to admin dashboard (different URL)

### 7.2 Test Admin Dashboard
1. Check admin dashboard
2. Try updating complaint status

- [ ] Admin dashboard loads
- [ ] Can see complaints
- [ ] Can change status dropdown
- [ ] Status updates successfully
- [ ] Change reflects immediately

---

## 🐛 Troubleshooting

### Backend Won't Start
```bash
# Check port availability
netstat -ano | findstr :5000

# If port is busy, change in backend/.env:
PORT=5001

# Also update frontend .env.local:
NEXT_PUBLIC_API_URL=http://localhost:5001
```

### Frontend Errors
```bash
# Clear and rebuild
rm -rf .next node_modules
npm install
npm run dev
```

### Database Errors
- Verify SQL schema ran successfully
- Check Service Role key is correct
- Go to Supabase Dashboard → SQL Editor → History

### AI Not Working
- Check Gemini API key is valid
- Verify internet connection
- Check backend console for errors
- Visit: https://makersuite.google.com to verify quota

### Map Not Loading
- Check browser console
- Verify internet connection (map tiles need to load)
- Ensure complaints have valid lat/lng

---

## ✅ Final Verification

Run through this flow completely:

1. [ ] Backend running ✓
2. [ ] Frontend running ✓
3. [ ] Can register ✓
4. [ ] Can login ✓
5. [ ] Can upload image ✓
6. [ ] AI analyzes correctly ✓
7. [ ] Complaint appears on map ✓
8. [ ] Shows in citizen dashboard ✓
9. [ ] Admin can see and update ✓
10. [ ] No console errors ✓

---

## 🎉 Success!

If all items are checked ✅, you're ready to:

1. **Practice your demo** - See `DEMO_SCRIPT.md`
2. **Prepare presentation** - See `HACKATHON.md`
3. **Deploy (optional)** - See `DEPLOYMENT.md`

---

## 📞 Quick Help

**Issue**: AI returns error
**Fix**: Check `backend/.env` has valid `GEMINI_API_KEY`

**Issue**: Database connection failed
**Fix**: Verify `SUPABASE_SERVICE_KEY` in `backend/.env`

**Issue**: Images not loading
**Fix**: Check storage bucket exists and is public

**Issue**: Port already in use
**Fix**: Change `PORT` in `backend/.env` and update frontend API URL

---

## 📋 Environment Variables Quick Reference

### Frontend (`.env.local`):
```
✓ NEXT_PUBLIC_SUPABASE_URL
✓ NEXT_PUBLIC_SUPABASE_ANON_KEY  
✓ NEXT_PUBLIC_API_URL
```

### Backend (`backend/.env`):
```
✓ PORT
✓ SUPABASE_URL
✓ SUPABASE_SERVICE_KEY (not anon!)
✓ GEMINI_API_KEY
✓ JWT_SECRET
```

---

**You're all set! Time to win the hackathon! 🏆**
