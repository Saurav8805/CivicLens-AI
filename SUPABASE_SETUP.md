# 🗄️ Supabase Setup Guide

## ✅ Step 1: Create Storage Bucket

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project: **ynvmgolgrxgzzodurxpr**
3. Navigate to **Storage** in the left sidebar
4. Click **"Create a new bucket"**
5. Bucket settings:
   - Name: `complaint-images`
   - Public: ✅ **Yes** (Enable)
   - File size limit: 10 MB
   - Allowed MIME types: `image/jpeg, image/jpg, image/png, image/webp`
6. Click **"Create bucket"**

---

## ✅ Step 2: Run Database Schema

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **"New query"**
3. Copy the entire contents from `supabase/schema.sql`
4. Paste into the SQL Editor
5. Click **"Run"** or press `Ctrl+Enter`
6. You should see: ✅ Success message

### What This Creates:
- ✅ `users` table (citizen and admin accounts)
- ✅ `complaints` table (civic issue reports)
- ✅ `departments` table (government departments)
- ✅ Row Level Security policies
- ✅ Storage bucket for images
- ✅ Indexes for performance
- ✅ 6 default departments

---

## ✅ Step 3: Get Service Role Key

⚠️ **IMPORTANT**: You need the Service Role Key for the backend!

1. Go to **Settings** → **API** in Supabase Dashboard
2. Scroll to **Project API keys**
3. Copy the **`service_role`** key (NOT the anon key)
4. Add it to `backend/.env`:

```env
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.ey...your_actual_service_key_here
```

**⚠️ SECURITY**: Never commit this key! It's already in `.gitignore`

---

## ✅ Step 4: Get Gemini API Key

1. Visit: https://makersuite.google.com/app/apikey
2. Click **"Create API Key"**
3. Copy the API key
4. Add to `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## ✅ Step 5: Verify Setup

### Backend Environment (`backend/.env`):
```env
PORT=5000
SUPABASE_URL=https://ynvmgolgrxgzzodurxpr.supabase.co
SUPABASE_SERVICE_KEY=eyJ... (your service role key)
GEMINI_API_KEY=AIza... (your Gemini key)
JWT_SECRET=civiclens_ai_secret_key_2024_namaste_dev_hackathon
```

### Frontend Environment (`.env.local`):
```env
NEXT_PUBLIC_SUPABASE_URL=https://ynvmgolgrxgzzodurxpr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ... (already set)
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## ✅ Step 6: Test Connection

### Test Backend:
```bash
cd backend
npm run dev
```

You should see:
```
🚀 CivicLens AI Backend running on port 5000
📍 API: http://localhost:5000/api
```

### Test Frontend:
```bash
npm run dev
```

Open http://localhost:3000

---

## 🔍 Verify Database

1. Go to **Table Editor** in Supabase Dashboard
2. You should see 3 tables:
   - ✅ `users`
   - ✅ `complaints`
   - ✅ `departments`

3. Click on `departments` table
4. You should see 6 rows:
   - Road Department
   - Sanitation
   - Water Supply
   - Electricity
   - Parks Department
   - Traffic Management

---

## 🔐 Security Checklist

- ✅ `.env.local` created (Frontend)
- ✅ `backend/.env` created (Backend)
- ✅ Service Role Key is private
- ✅ Files are in `.gitignore`
- ✅ Row Level Security enabled
- ✅ Storage bucket is public (for viewing images)

---

## 🐛 Troubleshooting

### "Invalid API key" error
- Check if SUPABASE_URL is correct
- Verify SUPABASE_SERVICE_KEY is the service_role key (not anon)
- Make sure there are no extra spaces in .env file

### "Storage bucket not found"
- Go to Storage in Supabase Dashboard
- Create `complaint-images` bucket
- Make sure it's set to **Public**

### "Table does not exist"
- Run the SQL schema from `supabase/schema.sql`
- Check SQL Editor for any errors
- Make sure all tables were created

### Backend can't connect
- Verify `backend/.env` exists
- Check SUPABASE_URL and SUPABASE_SERVICE_KEY
- Restart backend server

---

## 📝 Quick Reference

**Your Supabase Project**: 
- URL: `https://ynvmgolgrxgzzodurxpr.supabase.co`
- Project ID: `ynvmgolgrxgzzodurxpr`

**Important Endpoints**:
- Dashboard: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr
- SQL Editor: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/sql
- Storage: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/storage
- Table Editor: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/editor

---

## ✅ All Set!

Once you've completed these steps:
1. Storage bucket created ✓
2. SQL schema executed ✓
3. Service role key added ✓
4. Gemini API key added ✓
5. Both servers running ✓

You're ready to test the application! 🚀

Next: Follow **QUICK_START.md** for testing the app.
