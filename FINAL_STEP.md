# 🎯 Final Step - Get Gemini API Key

You're almost done! Just one more API key needed.

---

## ⚡ Get Gemini API Key (2 minutes)

### Option 1: Quick Method

1. **Click this link**: https://aistudio.google.com/app/apikey

2. **Sign in** with your Google account

3. **Click "Create API key"**

4. **Choose**:
   - "Create API key in new project" (recommended)
   - OR select existing project

5. **Copy the key** (starts with `AIza...`)

6. **Open** `backend\.env` in your editor

7. **Replace line 9**:
   ```
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   
   **With**:
   ```
   GEMINI_API_KEY=AIzaSyC-xxxxxxxxxxxxxxxxxxxx
   ```
   (Paste your actual key)

8. **Save the file**

---

## ✅ Your backend/.env Should Now Look Like:

```env
# Server Configuration
PORT=5000

# Supabase Configuration
SUPABASE_URL=https://ynvmgolgrxgzzodurxpr.supabase.co
SUPABASE_SERVICE_KEY=sb_secret_MrY6G... (✓ Already set!)

# Google Gemini AI  
GEMINI_API_KEY=AIzaSyC... (👈 Add this!)

# JWT Secret
JWT_SECRET=civiclens_ai_secret_key_2024_namaste_dev_hackathon
```

---

## 🚀 After Adding Gemini Key

Your backend should start successfully:

```bash
cd backend
npm run dev
```

**Expected output**:
```
🔍 Checking environment variables...
PORT: 5000
SUPABASE_URL: ✓ Set
SUPABASE_SERVICE_KEY: ✓ Set
GEMINI_API_KEY: ✓ Set
🚀 CivicLens AI Backend running on port 5000
📍 API: http://localhost:5000/api
```

---

## 🎉 Then You're Ready!

Once backend is running:

### Terminal 1 (Already running):
```bash
cd backend
npm run dev
```

### Terminal 2 (New terminal):
```bash
cd d:\NamasteDev\CivicLens-AI
npm run dev
```

### Browser:
```
http://localhost:3000
```

---

## 🔗 Quick Links

**Get Gemini Key**: https://aistudio.google.com/app/apikey

**Alternative Link**: https://makersuite.google.com/app/apikey

---

## ⚠️ If You Get "Invalid API Key" Error

1. Make sure you copied the entire key
2. No extra spaces before or after
3. Key should start with `AIza`
4. Make sure you have API quota (free tier is fine)

---

## 📋 Checklist

- [x] Supabase URL configured
- [x] Supabase Service Key configured
- [ ] Gemini API Key configured ← **You are here!**
- [ ] Backend running
- [ ] Frontend running
- [ ] App working!

---

**Just get the Gemini key and you're done! Takes 2 minutes! 🚀**

After that, you can:
1. Test the app
2. Practice your demo
3. Win the hackathon! 🏆
