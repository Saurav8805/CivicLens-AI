# 🔒 Security Notice

## ⚠️ IMPORTANT: Protect Your Credentials

Your Supabase credentials and API keys are now configured locally. Here's what you MUST do:

---

## ✅ What's Already Protected

These files are already in `.gitignore` and won't be committed:

- ✅ `.env.local` (Frontend credentials)
- ✅ `backend/.env` (Backend credentials)
- ✅ `node_modules/`
- ✅ `.next/`

---

## 🚫 NEVER Share These

**Private Keys** (Keep secret):
- Service Role Key (`SUPABASE_SERVICE_KEY`)
- Gemini API Key (`GEMINI_API_KEY`)
- JWT Secret (`JWT_SECRET`)

**Public Keys** (OK to expose in frontend):
- Anon Key (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
- Supabase URL (`NEXT_PUBLIC_SUPABASE_URL`)

---

## 📋 Before Committing to Git

Always check:

```bash
# Verify .gitignore is working
git status

# Should NOT see:
# - .env.local
# - backend/.env
```

---

## 🔄 If You Accidentally Exposed Keys

1. **Regenerate All Keys**:
   - Go to Supabase Dashboard → Settings → API
   - Click "Reset" on Service Role Key
   - Update `backend/.env`

2. **Regenerate Gemini Key**:
   - Go to Google AI Studio
   - Delete old key
   - Create new one
   - Update `backend/.env`

3. **Update JWT Secret**:
   - Generate new random string
   - Update `backend/.env`

---

## 🎯 Safe Sharing

**Safe to share**:
- ✅ Code files (`.ts`, `.tsx`, `.js`)
- ✅ Documentation (`.md` files)
- ✅ Configuration templates (`.env.example`)
- ✅ Database schema (`schema.sql`)

**NEVER share**:
- ❌ `.env.local`
- ❌ `backend/.env`
- ❌ Any file containing actual API keys

---

## 🔐 Production Deployment

When deploying to Vercel/Railway:

1. Add environment variables through their dashboards
2. Never commit production keys
3. Use different keys for dev/production
4. Enable 2FA on all accounts

---

## ✅ Checklist

- [x] `.env.local` is in `.gitignore`
- [x] `backend/.env` is in `.gitignore`
- [x] Service Role Key is private
- [x] Gemini API Key is private
- [ ] Verified with `git status`
- [ ] Never shared keys publicly

---

## 📞 If You Have Questions

- Don't post keys in public forums
- Don't share keys in Discord/Slack
- Don't commit keys to GitHub
- Use environment variables properly

---

**Remember**: Your keys are like passwords. Treat them as sensitive information! 🔒
