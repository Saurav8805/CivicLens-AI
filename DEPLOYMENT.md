# Deployment Guide

This guide covers deploying CivicLens AI to production.

---

## Architecture Overview

- **Frontend**: Vercel (Next.js)
- **Backend**: Railway (Node.js)
- **Database**: Supabase (PostgreSQL)
- **Storage**: Supabase Storage

---

## 1. Deploy Database (Supabase)

Your Supabase project is already cloud-hosted!

1. ✅ Database is live
2. ✅ Run the schema from `supabase/schema.sql` in SQL Editor
3. ✅ Note down your Project URL and API Keys

---

## 2. Deploy Backend (Railway)

### Option A: Using Railway CLI

```bash
# Install Railway CLI
npm i -g @railway/cli

# Login
railway login

# Initialize project
cd backend
railway init

# Add environment variables
railway variables set SUPABASE_URL=your_url
railway variables set SUPABASE_SERVICE_KEY=your_key
railway variables set GEMINI_API_KEY=your_key
railway variables set JWT_SECRET=your_secret
railway variables set PORT=5000

# Deploy
railway up
```

### Option B: Using Railway Dashboard

1. Go to [railway.app](https://railway.app)
2. Click "New Project" → "Deploy from GitHub repo"
3. Select your repository and choose `backend` folder
4. Add environment variables in Settings:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_KEY`
   - `GEMINI_API_KEY`
   - `JWT_SECRET`
   - `PORT`
5. Deploy!

### Get Backend URL

After deployment, Railway will provide a URL like:
`https://your-app.railway.app`

---

## 3. Deploy Frontend (Vercel)

### Option A: Using Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow prompts
# Add environment variables when asked
```

### Option B: Using Vercel Dashboard

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - Framework: Next.js
   - Root Directory: `./`
5. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   NEXT_PUBLIC_API_URL=https://your-backend.railway.app
   ```
6. Click "Deploy"

---

## 4. Update CORS Settings

In your backend `server.js`, update CORS to allow your Vercel domain:

```javascript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-app.vercel.app'
  ]
}));
```

Redeploy backend after this change.

---

## 5. Update Image Domains

In `next.config.js`, add your Supabase domain:

```javascript
images: {
  domains: [
    'your-project-id.supabase.co',
  ],
},
```

---

## 6. Test Production Deployment

1. Visit your Vercel URL
2. Register a new account
3. Upload a test complaint
4. Check if AI analysis works
5. View on map
6. Test admin features

---

## Environment Variables Checklist

### Frontend (.env in Vercel)
```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
NEXT_PUBLIC_API_URL=
```

### Backend (.env in Railway)
```
PORT=5000
SUPABASE_URL=
SUPABASE_SERVICE_KEY=
GEMINI_API_KEY=
JWT_SECRET=
```

---

## Post-Deployment

### Enable Custom Domain (Optional)

#### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records

#### Railway
1. Go to Project Settings → Networking
2. Add custom domain
3. Update DNS records

### Monitor Logs

- **Frontend**: Check Vercel deployment logs
- **Backend**: Check Railway logs
- **Database**: Check Supabase logs

### Set Up Monitoring

- Use Vercel Analytics for frontend
- Use Railway monitoring for backend
- Set up Supabase database monitoring

---

## Scaling Considerations

### Database
- Monitor Supabase usage
- Upgrade plan if needed
- Consider read replicas for high traffic

### Backend
- Railway auto-scales based on traffic
- Monitor memory and CPU usage
- Consider adding Redis for caching

### Frontend
- Vercel handles scaling automatically
- Optimize images and assets
- Use Next.js Image optimization

---

## Security Checklist

✅ Environment variables are set correctly
✅ CORS is configured properly
✅ API keys are kept secret
✅ Row Level Security is enabled in Supabase
✅ File upload limits are set
✅ Rate limiting is considered (future enhancement)

---

## Backup Strategy

### Database
- Supabase provides automatic daily backups
- Export data periodically
- Test restore procedures

### Images
- Supabase Storage is redundant
- Consider periodic exports for long-term storage

---

## Troubleshooting Production Issues

### Backend Not Responding
1. Check Railway logs
2. Verify environment variables
3. Check database connection
4. Verify API keys

### Frontend Errors
1. Check Vercel deployment logs
2. Verify environment variables
3. Check API URL is correct
4. Test backend endpoint directly

### AI Not Working
1. Verify Gemini API key
2. Check API quota
3. Verify image upload works
4. Check backend logs

### Map Not Loading
1. Verify complaints have valid coordinates
2. Check browser console for errors
3. Verify Leaflet is loading

---

## Performance Optimization

1. **Enable Caching**
   - Cache API responses
   - Use CDN for static assets

2. **Optimize Images**
   - Use Next.js Image component
   - Compress uploads before storing

3. **Database Optimization**
   - Add indexes for common queries
   - Use connection pooling

4. **API Optimization**
   - Implement pagination
   - Add rate limiting
   - Use compression

---

## Cost Estimation

### Free Tier (Development)
- Vercel: Free for hobby projects
- Railway: $5/month credit
- Supabase: Free tier (500MB database)
- Gemini AI: Free tier (limited requests)

### Production Tier (Estimated)
- Vercel Pro: $20/month
- Railway: $5-20/month (based on usage)
- Supabase Pro: $25/month
- Gemini AI: Pay per use (~$0.002 per request)

**Total: ~$50-70/month** for moderate traffic

---

## Continuous Deployment

### Auto-Deploy on Git Push

Both Vercel and Railway support automatic deployments:

1. Push to `main` branch → Auto-deploy to production
2. Push to `develop` branch → Deploy to staging (optional)
3. Pull requests → Deploy preview environments

---

## Monitoring & Analytics

### Recommended Tools
- Vercel Analytics (Frontend performance)
- Railway Metrics (Backend performance)
- Supabase Dashboard (Database queries)
- Google Analytics (User behavior)

---

## Support

For deployment issues:
1. Check service status pages
2. Review documentation
3. Contact support teams

---

**Your app is now live! 🚀**

Share your deployment URL and start making your city better with CivicLens AI!
