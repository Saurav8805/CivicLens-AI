# ✅ Remaining Setup Tasks

You're almost there! Here's what's left to do:

---

## 🎯 Task 1: Get Gemini API Key (2 minutes) ⚡ DO THIS FIRST

### Quick Steps:
1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Click "Create API key"
4. Copy the key (starts with `AIza...`)
5. Open `backend\.env`
6. Replace:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   With:
   ```
   GEMINI_API_KEY=AIzaSyC... (your actual key)
   ```
7. Save the file

**👉 See [FINAL_STEP.md](FINAL_STEP.md) for detailed instructions**

---

## 🗄️ Task 2: Create Storage Bucket (2 minutes)

### Quick Steps:
1. Go to: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/storage/buckets
2. Click "New bucket"
3. Settings:
   - Name: `complaint-images`
   - Public: ✅ **Check this box**
   - File size limit: 10485760 (10 MB)
4. Click "Create bucket"

**Why**: This stores uploaded complaint images

---

## 📊 Task 3: Run Database Schema (2 minutes)

### Quick Steps:
1. Go to: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/sql/new
2. Open `supabase/schema.sql` in VS Code
3. Copy all the SQL code
4. Paste into Supabase SQL Editor
5. Click "Run" (or press Ctrl+Enter)
6. Wait for "Success. No rows returned"

**What this creates**:
- ✅ `users` table
- ✅ `complaints` table
- ✅ `departments` table (with 6 default departments)
- ✅ Security policies
- ✅ Indexes

---

## 🚀 After Completing Tasks

### Start Backend (Terminal 1):
```bash
cd d:\NamasteDev\CivicLens-AI\backend
npm run dev
```

Should see:
```
✓ SUPABASE_URL: Set
✓ SUPABASE_SERVICE_KEY: Set
✓ GEMINI_API_KEY: Set
🚀 CivicLens AI Backend running on port 5000
```

### Start Frontend (Terminal 2):
```bash
cd d:\NamasteDev\CivicLens-AI
npm run dev
```

Should see:
```
▲ Next.js 15.0.0
- Local: http://localhost:3000
✓ Ready
```

### Open Browser:
```
http://localhost:3000
```

---

## 📋 Quick Checklist

### Environment Setup:
- [x] Frontend dependencies installed
- [x] Backend dependencies installed
- [x] `.env.local` configured (frontend)
- [x] Supabase URL in `backend/.env`
- [x] Supabase Service Key in `backend/.env`
- [ ] **Gemini API Key in `backend/.env`** ← Task 1

### Database Setup:
- [ ] Storage bucket created ← Task 2
- [ ] Database schema executed ← Task 3

### Running:
- [ ] Backend starts without errors
- [ ] Frontend starts without errors
- [ ] Can access http://localhost:3000

---

## 🎯 Priority Order

Do in this exact order:

1. **Get Gemini API Key** → Backend needs this to start
2. **Create Storage Bucket** → For uploading images
3. **Run Database Schema** → For storing data

**Total time: 6 minutes**

---

## 🔗 All Links You Need

| Task | Link |
|------|------|
| Gemini API | https://aistudio.google.com/app/apikey |
| Storage Bucket | https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/storage/buckets |
| SQL Editor | https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/sql/new |

---

## ✅ What's Already Done

- ✅ Project structure created
- ✅ All code files written
- ✅ Frontend configured with Supabase
- ✅ Backend configured with Supabase URL and Service Key
- ✅ JWT secret configured
- ✅ Dependencies installed
- ✅ Documentation complete

**You're 95% done! Just 3 quick tasks left! 🚀**

---

## 🆘 Need Help?

**Backend won't start?**
→ Make sure you added the Gemini API key to `backend\.env`

**"Storage bucket not found" error?**
→ Create the `complaint-images` bucket in Supabase

**"Table does not exist" error?**
→ Run the SQL schema from `supabase/schema.sql`

---

**Start with Task 1 (Gemini API Key) right now! Takes 2 minutes! 👆**
