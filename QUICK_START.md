# ⚡ Quick Start Guide

Get CivicLens AI running in 10 minutes!

---

## 1️⃣ Install Dependencies (2 minutes)

```bash
# Install frontend
npm install

# Install backend
cd backend
npm install
cd ..
```

---

## 2️⃣ Setup Supabase (3 minutes)

1. **Create Account**: Go to [supabase.com](https://supabase.com)
2. **New Project**: Click "New Project"
3. **Run SQL**: 
   - Open SQL Editor
   - Copy all from `supabase/schema.sql`
   - Paste and execute
4. **Get Credentials**:
   - Settings → API
   - Copy Project URL and keys

---

## 3️⃣ Get Gemini API Key (2 minutes)

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key

---

## 4️⃣ Configure Environment (1 minute)

### Frontend: Create `.env.local` in root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend: Create `.env` in backend folder:

```env
PORT=5000
SUPABASE_URL=your_supabase_url_here
SUPABASE_SERVICE_KEY=your_supabase_service_key_here
GEMINI_API_KEY=your_gemini_api_key_here
JWT_SECRET=changethissecretkey123456
```

---

## 5️⃣ Run Application (1 minute)

### Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Should see:
```
🚀 CivicLens AI Backend running on port 5000
📍 API: http://localhost:5000/api
```

### Terminal 2 - Frontend:
```bash
npm run dev
```

Should see:
```
▲ Next.js 15.0.0
- Local: http://localhost:3000
```

---

## 6️⃣ Test It! (1 minute)

1. Open http://localhost:3000
2. Click "Get Started"
3. Register an account
4. Go to "Report Issue"
5. Upload a test image
6. Watch AI magic! ✨

---

## 🎯 Test Accounts

After registering, you'll have:

**Your Citizen Account**:
- Use for reporting issues
- Track your complaints

**Create Admin Account**:
- Register another account
- Select "Department Admin" role
- Use for managing complaints

---

## 📁 Sample Test Images

You'll need images of civic issues for testing. Use:

- Your own photos of potholes, garbage, etc.
- Stock images from internet
- AI-generated images

**Tip**: Have 3-5 test images ready before demo!

---

## ✅ Verification Checklist

Make sure everything works:

- [ ] Backend responds at http://localhost:5000/api/health
- [ ] Frontend loads at http://localhost:3000
- [ ] Can register an account
- [ ] Can login
- [ ] Location permission works
- [ ] Can upload image
- [ ] AI analysis completes (3-5 seconds)
- [ ] Map shows markers
- [ ] Dashboard displays data
- [ ] Admin can update status

---

## 🐛 Quick Troubleshooting

### Backend won't start
```bash
# Check if port 5000 is in use
netstat -ano | findstr :5000

# Or try different port in backend/.env
PORT=5001
```

### Frontend build errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

### AI not working
- Check Gemini API key is correct
- Verify internet connection
- Check backend console for errors

### Map not loading
- Check browser console
- Verify internet connection
- Make sure complaints have valid coordinates

---

## 🚀 You're Ready!

The project should now be running. Time to:

1. Test all features
2. Prepare your demo
3. Practice the flow
4. Win the hackathon! 🏆

---

## 📚 More Help

- **Full Setup**: See `SETUP.md`
- **Deployment**: See `DEPLOYMENT.md`
- **Demo Tips**: See `DEMO_SCRIPT.md`
- **Project Info**: See `PROJECT_SUMMARY.md`

---

**Need help?** Check the detailed guides above!
