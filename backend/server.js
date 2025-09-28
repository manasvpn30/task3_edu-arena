import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Simple in-memory data (for testing without database)
const sampleCourses = [
  {
    id: '1',
    title: 'Artificial Intelligence and Machine Learning',
    description: 'Master the fundamentals of AI and ML, including supervised and unsupervised learning, neural networks, and real-world applications.',
    instructor: 'Dr. Sarah Chen',
    price: 199,
    duration: 60,
    category: 'AI/ML',
    level: 'Intermediate',
    students: 1250,
    rating: 4.9,
    lectures: 45,
    reviews: [
      {
        id: 1,
        student_name: 'Michael Johnson',
        rating: 5,
        comment: 'Absolutely brilliant course! Dr. Chen explains complex concepts with incredible clarity.',
        avatar: '👨‍💼',
        review_date: '2024-01-15'
      }
    ]
  },
  {
    id: '2',
    title: 'Generative AI and Large Language Models',
    description: 'Learn to build and fine-tune generative AI models including GPT, DALL-E, and Stable Diffusion.',
    instructor: 'Prof. Alex Rodriguez',
    price: 249,
    duration: 40,
    category: 'Generative AI',
    level: 'Advanced',
    students: 890,
    rating: 5.0,
    lectures: 32,
    reviews: [
      {
        id: 2,
        student_name: 'David Wilson',
        rating: 5,
        comment: 'Mind-blowing content! The LLM projects helped me land a job at a top AI company.',
        avatar: '👨‍🎓',
        review_date: '2024-01-18'
      }
    ]
  }
];

// API Key Middleware
const authenticateApiKey = (req, res, next) => {
  const apiKey = req.headers['x-api-key'];
  
  const validApiKeys = ['edu_arena_dev_key_2024', 'edu_arena_admin_key_2024'];
  
  if (!apiKey) {
    return res.status(401).json({
      success: false,
      message: 'API key is required',
      error: 'MISSING_API_KEY'
    });
  }

  if (!validApiKeys.includes(apiKey)) {
    return res.status(401).json({
      success: false,
      message: 'Invalid API key',
      error: 'INVALID_API_KEY'
    });
  }

  next();
};

// Routes

// Health check
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🎉 Edu-Arena API is running!',
    timestamp: new Date().toISOString(),
    version: '1.0.0',
    endpoints: {
      health: 'GET /health',
      courses: 'GET /courses',
      course: 'GET /courses/:id'
    }
  });
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: '✅ API Server is healthy',
    timestamp: new Date().toISOString()
  });
});

// Get all courses
app.get('/courses', authenticateApiKey, (req, res) => {
  res.json({
    success: true,
    data: sampleCourses,
    count: sampleCourses.length
  });
});

// Get single course
app.get('/courses/:id', authenticateApiKey, (req, res) => {
  const courseId = req.params.id;
  const course = sampleCourses.find(c => c.id === courseId);
  
  if (!course) {
    return res.status(404).json({
      success: false,
      message: 'Course not found'
    });
  }

  res.json({
    success: true,
    data: course
  });
});

// Create new course (Admin only)
app.post('/courses', authenticateApiKey, (req, res) => {
  const apiKey = req.headers['x-api-key'];
  
  // Check if admin key
  if (apiKey !== 'edu_arena_admin_key_2024') {
    return res.status(403).json({
      success: false,
      message: 'Admin access required'
    });
  }

  const { title, description, instructor, price, duration, category, level } = req.body;
  
  if (!title || !description || !instructor || !price || !duration || !category) {
    return res.status(400).json({
      success: false,
      message: 'All fields are required'
    });
  }

  const newCourse = {
    id: (sampleCourses.length + 1).toString(),
    title,
    description,
    instructor,
    price,
    duration,
    category,
    level: level || 'Intermediate',
    students: 0,
    rating: 0,
    lectures: 0,
    reviews: [],
    created_at: new Date().toISOString()
  };

  sampleCourses.push(newCourse);

  res.status(201).json({
    success: true,
    message: 'Course created successfully',
    data: newCourse
  });
});

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API endpoint not found',
    requestedUrl: req.originalUrl,
    availableEndpoints: [
      'GET  /',
      'GET  /health',
      'GET  /courses',
      'GET  /courses/:id',
      'POST /courses'
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Edu-Arena API Server running on port ${PORT}`);
  console.log(`📍 Base URL: http://localhost:${PORT}`);
  console.log(`🔑 Test API Key: edu_arena_dev_key_2024`);
  console.log(`👑 Admin API Key: edu_arena_admin_key_2024`);
  console.log('\n📚 Available Endpoints:');
  console.log('   GET  /health - Health check');
  console.log('   GET  /courses - Get all courses');
  console.log('   GET  /courses/:id - Get single course');
  console.log('   POST /courses - Create new course (Admin only)');
});