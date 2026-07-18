# CivicLens AI - Setup Guide

This guide will help you set up and run the CivicLens AI project for the NamasteDev Hackathon.

---

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account
- Google Gemini API key

---

## Step 1: Clone and Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

---

## Step 2: Set Up Supabase

1. **Create a Supabase Project**
   - Go to [supabase.com](https://supabase.com)
   - Create a new project
   - Wait for the database to be provisioned

2. **Run Database Schema**
   - In Supabase Dashboard, go to SQL Editor
   - Copy the contents of `supabase/schema.sql`
   - Paste and run the SQL

3. **Get Your Credentials**
   - Go to Settings > API
   - Copy the Project URL and API keys

---

## Step 3: Get Google Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Save the key for the next step

---

## Step 4: Configure Environment Variables

### Frontend (.env.local)

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Backend (backend/.env)

Create a `.env` file in the backend directory:

```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_KEY=your_supabase_service_role_key
GEMINI_API_KEY=your_gemini_api_key
JWT_SECRET=your_random_secret_key_here
```

---

## Step 5: Update Next.js Config

In `next.config.js`, update the image domain with your Supabase project ID:

```javascript
images: {
  domains: ['your-project-id.supabase.co'],
},
```

---

## Step 6: Run the Application

### Terminal 1 - Backend

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Terminal 2 - Frontend

```bash
npm run dev
```

Frontend will run on `http://localhost:3000`

---

## Step 7: Test the Application

1. **Register an Account**
   - Go to `http://localhost:3000/register`
   - Create a citizen account

2. **Upload a Complaint**
   - Login and go to Upload
   - Take/upload a photo of a civic issue
   - Let AI analyze it

3. **View on Map**
   - Go to Map view to see all complaints

4. **Admin Dashboard**
   - Register another account with role "Department Admin"
   - Login to see the admin dashboard
   - Update complaint statuses

---

## Project Structure

```
CivicLens-AI/
├── app/                      # Next.js 15 App Router
│   ├── page.tsx             # Home page
│   ├── login/               # Login page
│   ├── register/            # Registration page
│   ├── upload/              # Upload complaint page
│   ├── map/                 # Public map view
│   ├── dashboard/           # Citizen dashboard
│   └── admin/dashboard/     # Admin dashboard
├── components/              # Reusable components
│   └── MapComponent.tsx     # Leaflet map component
├── backend/                 # Express API server
│   ├── server.js           # Main server file
│   └── uploads/            # Temporary upload folder
├── supabase/               # Database schema
│   └── schema.sql          # SQL setup script
└── public/                 # Static assets
```

---

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Complaints
- `GET /api/complaints` - Get all complaints (with filters)
- `GET /api/complaints/:id` - Get single complaint
- `POST /api/complaints/upload` - Upload and analyze complaint
- `PATCH /api/complaints/:id/status` - Update complaint status
- `GET /api/users/:userId/complaints` - Get user's complaints

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

### Departments
- `GET /api/departments` - Get all departments

---

## Features Implemented

✅ User Authentication (Citizen & Admin)
✅ AI Image Analysis (Gemini Vision)
✅ Automatic Complaint Generation
✅ Severity Detection
✅ Department Routing
✅ GPS Location Capture
✅ Interactive Map with Filters
✅ Citizen Dashboard
✅ Admin Dashboard
✅ Status Updates
✅ Real-time Statistics

---

## Technologies Used

### Frontend
- Next.js 15
- React 18
- TypeScript
- Tailwind CSS
- Leaflet Maps
- Lucide Icons

### Backend
- Node.js
- Express.js
- Multer (file uploads)
- Google Gemini AI

### Database
- Supabase (PostgreSQL)
- Row Level Security

---

## Troubleshooting

### Backend Issues
- Make sure `.env` file is in the `backend` folder
- Check if PORT 5000 is available
- Verify Supabase credentials

### Frontend Issues
- Clear `.next` folder and rebuild: `rm -rf .next && npm run dev`
- Check if backend is running
- Verify environment variables

### Map Not Loading
- Check internet connection (map tiles need to load)
- Verify complaints have valid lat/lng coordinates

### AI Analysis Failing
- Verify Gemini API key is correct
- Check API quota/limits
- Ensure image is valid format

---

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Backend (Railway)
1. Push backend folder to GitHub
2. Create new project in Railway
3. Add environment variables
4. Deploy

### Database
- Supabase is already cloud-hosted

---

## Next Steps / Future Enhancements

- Add duplicate detection
- Implement push notifications
- Add voice complaint feature
- Mobile app (React Native)
- AI translation for multiple languages
- WhatsApp bot integration
- Offline support with sync

---

## License

MIT License

---

## Support

For issues or questions, please contact the development team.

**Built with ❤️ for NamasteDev AI Hackathon**
