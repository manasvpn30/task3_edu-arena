import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'edu_arena',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
});

async function createTables() {
  const client = await pool.connect();
  
  try {
    console.log('🔄 Creating database tables...');

    // Courses table
    await client.query(`
      CREATE TABLE IF NOT EXISTS courses (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        title VARCHAR(255) NOT NULL,
        description TEXT,
        instructor VARCHAR(255) NOT NULL,
        price DECIMAL(10,2) NOT NULL DEFAULT 0,
        duration INTEGER NOT NULL,
        category VARCHAR(100),
        level VARCHAR(50),
        students INTEGER DEFAULT 0,
        rating DECIMAL(3,2) DEFAULT 0,
        lectures INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Reviews table
    await client.query(`
      CREATE TABLE IF NOT EXISTS reviews (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
        student_name VARCHAR(255) NOT NULL,
        rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
        comment TEXT NOT NULL,
        avatar VARCHAR(10),
        review_date DATE DEFAULT CURRENT_DATE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Tables created successfully!');

    // Insert sample courses
    console.log('🔄 Inserting sample data...');
    
    const sampleCourses = [
      {
        title: 'Artificial Intelligence and Machine Learning',
        description: 'Master the fundamentals of AI and ML, including supervised and unsupervised learning, neural networks, and real-world applications.',
        instructor: 'Dr. Sarah Chen',
        price: 199,
        duration: 60,
        category: 'AI/ML',
        level: 'Intermediate',
        students: 1250,
        rating: 4.9,
        lectures: 45
      },
      {
        title: 'Generative AI and Large Language Models',
        description: 'Learn to build and fine-tune generative AI models including GPT, DALL-E, and Stable Diffusion.',
        instructor: 'Prof. Alex Rodriguez',
        price: 249,
        duration: 40,
        category: 'Generative AI',
        level: 'Advanced',
        students: 890,
        rating: 5.0,
        lectures: 32
      },
      {
        title: 'Deep Learning Fundamentals',
        description: 'Dive deep into neural networks, convolutional networks, RNNs, and transformers.',
        instructor: 'Dr. Michael Thompson',
        price: 179,
        duration: 50,
        category: 'Deep Learning',
        level: 'Intermediate',
        students: 2100,
        rating: 4.8,
        lectures: 38
      }
    ];

    for (const course of sampleCourses) {
      const result = await client.query(
        `INSERT INTO courses (title, description, instructor, price, duration, category, level, students, rating, lectures) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
         RETURNING id`,
        [course.title, course.description, course.instructor, course.price, course.duration, 
         course.category, course.level, course.students, course.rating, course.lectures]
      );

      // Insert sample reviews for each course
      const courseId = result.rows[0].id;
      
      const sampleReviews = [
        {
          student_name: 'Michael Johnson',
          rating: 5,
          comment: 'Absolutely brilliant course! The instructor explains complex concepts with incredible clarity.',
          avatar: '👨‍💼'
        },
        {
          student_name: 'Emily Davis',
          rating: 5,
          comment: 'The projects were challenging but extremely rewarding. Highly recommended!',
          avatar: '👩‍🔬'
        }
      ];

      for (const review of sampleReviews) {
        await client.query(
          `INSERT INTO reviews (course_id, student_name, rating, comment, avatar) 
           VALUES ($1, $2, $3, $4, $5)`,
          [courseId, review.student_name, review.rating, review.comment, review.avatar]
        );
      }
    }

    console.log('✅ Sample data inserted successfully!');
    console.log('🎉 Database setup completed!');

  } catch (error) {
    console.error('❌ Error setting up database:', error);
  } finally {
    client.release();
    await pool.end();
  }
}

createTables();