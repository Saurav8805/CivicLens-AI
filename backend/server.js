require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { createClient } = require('@supabase/supabase-js');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Check environment variables
console.log('🔍 Checking environment variables...');
console.log('PORT:', process.env.PORT || 'Not set (using default 5000)');
console.log('SUPABASE_URL:', process.env.SUPABASE_URL ? '✓ Set' : '✗ Missing');
console.log('SUPABASE_SERVICE_KEY:', process.env.SUPABASE_SERVICE_KEY ? '✓ Set' : '✗ Missing');
console.log('GEMINI_API_KEY:', process.env.GEMINI_API_KEY ? '✓ Set' : '✗ Missing');

// Validate required environment variables
if (!process.env.SUPABASE_URL || process.env.SUPABASE_URL.includes('your_')) {
  console.error('\n❌ ERROR: SUPABASE_URL is not configured!');
  console.error('📝 Please add your Supabase URL to backend/.env');
  console.error('🔗 Get it from: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/settings/api\n');
  process.exit(1);
}

if (!process.env.SUPABASE_SERVICE_KEY || process.env.SUPABASE_SERVICE_KEY.includes('your_')) {
  console.error('\n❌ ERROR: SUPABASE_SERVICE_KEY is not configured!');
  console.error('📝 Please add your Service Role Key to backend/.env');
  console.error('🔗 Get it from: https://supabase.com/dashboard/project/ynvmgolgrxgzzodurxpr/settings/api');
  console.error('⚠️  Use the SERVICE_ROLE key, NOT the anon key!\n');
  process.exit(1);
}

if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.includes('your_')) {
  console.error('\n❌ ERROR: GEMINI_API_KEY is not configured!');
  console.error('📝 Please add your Gemini API key to backend/.env');
  console.error('🔗 Get it from: https://makersuite.google.com/app/apikey\n');
  process.exit(1);
}

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Initialize Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_KEY
);

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir);
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    // Accept all image types
    if (file.mimetype.startsWith('image/')) {
      return cb(null, true);
    }
    cb(new Error('Only image files are allowed!'));
  }
});

// Helper function to convert image to base64
function fileToGenerativePart(filePath, mimeType) {
  const fileData = fs.readFileSync(filePath);
  return {
    inlineData: {
      data: Buffer.from(fileData).toString('base64'),
      mimeType
    },
  };
}

// AI Analysis function
async function analyzeImage(imagePath, mimeType) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const prompt = `You are an AI assistant for a civic issue reporting system. Analyze this image and provide:

1. Issue Category: Identify the civic issue (e.g., Pothole, Garbage, Broken Streetlight, Water Leakage, Fallen Tree, Damaged Road, Broken Traffic Signal, Open Manhole, etc.)
2. Confidence Level: Your confidence percentage (0-100)
3. Severity: Rate as Low, Medium, High, or Critical based on urgency and safety risk
4. Description: Write a professional complaint description (2-3 sentences) that a government official would understand
5. Department: Identify the responsible department (Road Department, Sanitation, Water Supply, Electricity, Parks Department, Traffic Management, etc.)
6. Size/Extent: Estimate the size or extent of the issue (Small, Medium, Large)

Respond in JSON format:
{
  "category": "issue category",
  "confidence": confidence_percentage,
  "severity": "Low/Medium/High/Critical",
  "description": "professional complaint text",
  "department": "responsible department",
  "size": "Small/Medium/Large"
}`;

    const imagePart = fileToGenerativePart(imagePath, mimeType);
    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();
    
    // Extract JSON from response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    throw new Error('Failed to parse AI response');
  } catch (error) {
    console.error('AI Analysis Error:', error);
    throw error;
  }
}

// Routes

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'CivicLens AI Backend is running' });
});

// Register user (Simplified - No Supabase Auth for now)
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // Generate a simple UUID
    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Insert user directly into database
    const { data, error } = await supabase
      .from('users')
      .insert([
        {
          id: userId,
          name,
          email,
          role: role || 'citizen'
        }
      ])
      .select()
      .single();

    if (error) {
      // Check if user already exists
      if (error.code === '23505') {
        return res.status(400).json({ success: false, error: 'Email already registered' });
      }
      throw error;
    }

    res.json({ success: true, user: data });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(400).json({ success: false, error: error.message });
  }
});

// Login user (Simplified - No Supabase Auth for now)
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Get user by email
    const { data: userData, error: userError } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (userError || !userData) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    // Create a simple session token
    const sessionToken = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    res.json({ 
      success: true, 
      user: userData,
      session: {
        access_token: sessionToken,
        user: userData
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(401).json({ success: false, error: error.message });
  }
});

// Upload and analyze complaint
app.post('/api/complaints/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No image uploaded' });
    }

    const { latitude, longitude, userId } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({ success: false, error: 'Location data required' });
    }

    // Default analysis (AI disabled for now)
    const analysis = {
      category: "General Issue",
      confidence: 80,
      severity: "Medium",
      description: "Civic issue reported by citizen. Awaiting manual review by department.",
      department: "General Department",
      size: "Medium"
    };

    // Skip AI analysis to ensure upload works
    console.log('Using default analysis values (AI disabled)');

    // Upload image to Supabase Storage
    const fileBuffer = fs.readFileSync(req.file.path);
    const fileName = `${Date.now()}-${req.file.originalname}`;
    
    const { data: storageData, error: storageError } = await supabase.storage
      .from('complaint-images')
      .upload(fileName, fileBuffer, {
        contentType: req.file.mimetype
      });

    if (storageError) throw storageError;

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('complaint-images')
      .getPublicUrl(fileName);

    // Create complaint in database
    const { data: complaint, error: dbError } = await supabase
      .from('complaints')
      .insert([
        {
          user_id: userId,
          image_url: publicUrl,
          latitude: parseFloat(latitude),
          longitude: parseFloat(longitude),
          category: analysis.category,
          severity: analysis.severity,
          department: analysis.department,
          ai_description: analysis.description,
          confidence: analysis.confidence,
          size: analysis.size,
          status: 'Pending'
        }
      ])
      .select()
      .single();

    if (dbError) throw dbError;

    // Clean up local file
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      complaint,
      analysis
    });
  } catch (error) {
    console.error('Upload error:', error);
    // Clean up file on error
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get all complaints
app.get('/api/complaints', async (req, res) => {
  try {
    const { status, department, severity } = req.query;
    
    let query = supabase
      .from('complaints')
      .select('*, users(name, email)')
      .order('created_at', { ascending: false });

    if (status) query = query.eq('status', status);
    if (department) query = query.eq('department', department);
    if (severity) query = query.eq('severity', severity);

    const { data, error } = await query;

    if (error) throw error;

    res.json({ success: true, complaints: data });
  } catch (error) {
    console.error('Fetch complaints error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get complaint by ID
app.get('/api/complaints/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const { data, error } = await supabase
      .from('complaints')
      .select('*, users(name, email)')
      .eq('id', id)
      .single();

    if (error) throw error;

    res.json({ success: true, complaint: data });
  } catch (error) {
    console.error('Fetch complaint error:', error);
    res.status(404).json({ success: false, error: error.message });
  }
});

// Update complaint status
app.patch('/api/complaints/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const validStatuses = ['Pending', 'In Progress', 'Resolved'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, error: 'Invalid status' });
    }

    const { data, error } = await supabase
      .from('complaints')
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;

    res.json({ success: true, complaint: data });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get complaints by user
app.get('/api/users/:userId/complaints', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    res.json({ success: true, complaints: data });
  } catch (error) {
    console.error('Fetch user complaints error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get dashboard statistics
app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const { department } = req.query;

    let query = supabase.from('complaints').select('*');
    if (department) query = query.eq('department', department);

    const { data: complaints, error } = await query;
    if (error) throw error;

    const stats = {
      total: complaints.length,
      pending: complaints.filter(c => c.status === 'Pending').length,
      inProgress: complaints.filter(c => c.status === 'In Progress').length,
      resolved: complaints.filter(c => c.status === 'Resolved').length,
      high: complaints.filter(c => c.severity === 'High' || c.severity === 'Critical').length,
      byCategory: {},
      bySeverity: {},
      byDepartment: {}
    };

    // Count by category
    complaints.forEach(c => {
      stats.byCategory[c.category] = (stats.byCategory[c.category] || 0) + 1;
      stats.bySeverity[c.severity] = (stats.bySeverity[c.severity] || 0) + 1;
      stats.byDepartment[c.department] = (stats.byDepartment[c.department] || 0) + 1;
    });

    res.json({ success: true, stats });
  } catch (error) {
    console.error('Dashboard stats error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get departments
app.get('/api/departments', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('departments')
      .select('*')
      .order('department_name');

    if (error) throw error;

    res.json({ success: true, departments: data });
  } catch (error) {
    console.error('Fetch departments error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 CivicLens AI Backend running on port ${PORT}`);
  console.log(`📍 API: http://localhost:${PORT}/api`);
});
