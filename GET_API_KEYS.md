# 🔑 How to Get Your API Keys

Your backend is trying to start but needs API keys. Here's exactly how to get them:

---

## ⚡ Quick Fix (3 Steps)

### Step 1: Get Supabase Service Role Key (2 minutes)

1. **Click this link**: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/settings/api

2. **Scroll down** to "Project API keys" section

3. **Find the Service Role key** (NOT the anon key!)
   - It's labeled **"service_role"** with a 🔴 **"Secret"** badge
   - Click the eye icon 👁️ to reveal it
   - It starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`

4. **Copy the entire key**

5. **Open** `backend\.env` in your editor

6. **Replace this line**:
   ```
   SUPABASE_SERVICE_KEY=your_service_role_key_here_from_supabase_dashboard
   ```
   
   **With** (paste your actual key):
   ```
   SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6...
   ```

---

### Step 2: Get Gemini API Key (2 minutes)

1. **Click this link**: https://makersuite.google.com/app/apikey

2. **Sign in** with your Google account

3. **Click "Create API Key"**

4. **Choose**:
   - "Create API key in new project" (easier), OR
   - Select an existing Google Cloud project

5. **Copy the API key**
   - It starts with `AIza...`

6. **Open** `backend\.env` in your editor

7. **Replace this line**:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   
   **With** (paste your actual key):
   ```
   GEMINI_API_KEY=AIzaSyC...
   ```

---

### Step 3: Restart Backend

```bash
# Backend should restart automatically
# If not, stop it (Ctrl+C) and run:
npm run dev
```

---

## ✅ Your backend/.env Should Look Like This:

```env
# Server Configuration
PORT=5000

# Supabase Configuration
SUPABASE_URL=https://ynvmgolgrxgzzodurxpr.supabase.co
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3M... (your actual key)

# Google Gemini AI
GEMINI_API_KEY=AIzaSyC... (your actual key)

# JWT Secret
JWT_SECRET=civiclens_ai_secret_key_2024_namaste_dev_hackathon
```

---

## 🎯 What Each Key Does

### SUPABASE_URL
- **Already configured** ✅
- Points to your Supabase project
- Public information, safe to have

### SUPABASE_SERVICE_KEY
- **❌ YOU NEED THIS!**
- Allows backend to access database
- **Must be Service Role key** (has full admin access)
- **Keep private!** Never share or commit

### GEMINI_API_KEY
- **❌ YOU NEED THIS!**
- Allows backend to use Google's AI
- Required for image analysis
- **Keep private!** Has usage quota

### JWT_SECRET
- **Already configured** ✅
- Used for authentication tokens
- Can use the default for development

---

## 🔴 Common Mistakes

### ❌ Using Anon Key Instead of Service Role Key
**Wrong:**
```
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inludm1nb2xncnhnenp vZHVyeHByIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzcxNzU1OTksImV4cCI6MjA1Mjc1MTU5OX0...
```
(This has `"role":"anon"` in it)

**Right:**
```
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inludm1nb2xncnhnenp vZHVyeHByIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6...
```
(This has `"role":"service_role"` in it)

### ❌ Extra Spaces or Quotes
**Wrong:**
```
SUPABASE_SERVICE_KEY = "eyJ..."
SUPABASE_SERVICE_KEY='eyJ...'
```

**Right:**
```
SUPABASE_SERVICE_KEY=eyJ...
```
(No spaces, no quotes)

### ❌ Leaving Placeholder Text
**Wrong:**
```
SUPABASE_SERVICE_KEY=your_service_role_key_here_from_supabase_dashboard
```

**Right:**
```
SUPABASE_SERVICE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
(Actual key value)

---

## 🧪 Test Your Configuration

After adding keys, your backend should show:

```
🔍 Checking environment variables...
PORT: 5000
SUPABASE_URL: ✓ Set
SUPABASE_SERVICE_KEY: ✓ Set
GEMINI_API_KEY: ✓ Set
🚀 CivicLens AI Backend running on port 5000
📍 API: http://localhost:5000/api
```

If you see ✗ Missing, the key isn't configured correctly.

---

## 📸 Visual Guide

### Finding Service Role Key in Supabase:

```
Supabase Dashboard
└── Settings
    └── API
        └── Project API keys
            ├── anon public (❌ Don't use this)
            └── service_role 🔴 Secret (✅ Use this!)
                └── [Click eye icon to reveal]
```

### Gemini API Key:

```
Google AI Studio
└── Get API Key
    └── Create API Key
        └── Create in new/existing project
            └── Copy key (starts with AIza...)
```

---

## 🚨 Still Having Issues?

### Error: "supabaseUrl is required"
- Check `backend/.env` file exists
- Verify no typos in variable names
- Make sure file is saved

### Error: "Invalid API key"
- Service Role key from correct project
- No extra spaces or quotes
- Key copied completely

### Backend crashes immediately
- Check for syntax errors in `.env`
- Each key on its own line
- No blank lines between keys

---

## ✅ Success!

When configured correctly, you'll see:
```
✓ SUPABASE_URL: Set
✓ SUPABASE_SERVICE_KEY: Set  
✓ GEMINI_API_KEY: Set
🚀 Backend running on port 5000
```

Then your backend is ready! 🎉

---

**Now go get those keys! Takes less than 5 minutes! 🚀**
