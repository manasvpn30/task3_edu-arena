import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './styles/App.css'

// API Key Context
const ApiKeyContext = React.createContext()

export const useApiKey = () => {
  const context = React.useContext(ApiKeyContext)
  if (!context) {
    throw new Error('useApiKey must be used within an ApiKeyProvider')
  }
  return context
}

export const ApiKeyProvider = ({ children }) => {
  const [apiKey, setApiKey] = useState('')
  const [showModal, setShowModal] = useState(false)

  React.useEffect(() => {
    const storedKey = localStorage.getItem('edu_arena_api_key')
    if (storedKey) {
      setApiKey(storedKey)
    } else {
      setShowModal(true)
    }
  }, [])

  const saveApiKey = (key) => {
    setApiKey(key)
    localStorage.setItem('edu_arena_api_key', key)
    setShowModal(false)
  }

  const clearApiKey = () => {
    setApiKey('')
    localStorage.removeItem('edu_arena_api_key')
    setShowModal(true)
  }

  return (
    <ApiKeyContext.Provider value={{
      apiKey,
      saveApiKey,
      clearApiKey,
      showModal,
      setShowModal
    }}>
      {children}
    </ApiKeyContext.Provider>
  )
}

// Sample Courses Data with Reviews
const sampleCourses = [
  {
    id: '1',
    title: 'Artificial Intelligence and Machine Learning',
    description: 'Master the fundamentals of AI and ML, including supervised and unsupervised learning, neural networks, and real-world applications. Build intelligent systems from scratch.',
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
        student: 'Michael Johnson',
        rating: 5,
        comment: 'Absolutely brilliant course! Dr. Chen explains complex concepts with incredible clarity.',
        date: '2024-01-15',
        avatar: '👨‍💼'
      },
      {
        id: 2,
        student: 'Emily Davis',
        rating: 5,
        comment: 'The projects were challenging but extremely rewarding. Highly recommended!',
        date: '2024-01-10',
        avatar: '👩‍🔬'
      }
    ]
  },
  {
    id: '2',
    title: 'Generative AI and Large Language Models',
    description: 'Learn to build and fine-tune generative AI models including GPT, DALL-E, and Stable Diffusion. Create AI applications that generate text, images, and creative content.',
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
        id: 1,
        student: 'David Wilson',
        rating: 5,
        comment: 'Mind-blowing content! The LLM projects helped me land a job at a top AI company.',
        date: '2024-01-18',
        avatar: '👨‍🎓'
      },
      {
        id: 2,
        student: 'Sophia Martinez',
        rating: 5,
        comment: 'Prof. Rodriguez is a true expert. The course exceeded all my expectations.',
        date: '2024-01-12',
        avatar: '👩‍💻'
      }
    ]
  },
  {
    id: '3',
    title: 'Deep Learning Fundamentals',
    description: 'Dive deep into neural networks, convolutional networks, RNNs, and transformers. Understand the mathematics behind deep learning and build complex models.',
    instructor: 'Dr. Michael Thompson',
    price: 179,
    duration: 50,
    category: 'Deep Learning',
    level: 'Intermediate',
    students: 2100,
    rating: 4.8,
    lectures: 38,
    reviews: [
      {
        id: 1,
        student: 'Robert Brown',
        rating: 5,
        comment: 'Perfect balance of theory and practice. The math explanations were crystal clear.',
        date: '2024-01-20',
        avatar: '👨‍🏫'
      },
      {
        id: 2,
        student: 'Lisa Anderson',
        rating: 5,
        comment: 'The neural network implementations were challenging but incredibly educational.',
        date: '2024-01-14',
        avatar: '👩‍🔧'
      }
    ]
  }
]

// Star Rating Component
const StarRating = ({ rating, size = 'medium' }) => {
  const stars = []
  const sizeClass = size === 'large' ? 'star-large' : 'star-medium'
  
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span
        key={i}
        className={`star ${sizeClass} ${i <= rating ? 'star-filled' : 'star-empty'}`}
      >
        ★
      </span>
    )
  }
  
  return <div className="star-rating">{stars}</div>
}

// Review Component
const ReviewCard = ({ review }) => {
  return (
    <div className="review-card">
      <div className="review-header">
        <div className="review-avatar">
          {review.avatar}
        </div>
        <div className="review-info">
          <h4>{review.student}</h4>
          <div className="review-meta">
            <StarRating rating={review.rating} />
            <span className="review-date">{review.date}</span>
          </div>
        </div>
      </div>
      <p className="review-comment">{review.comment}</p>
    </div>
  )
}

// API Service
const API_BASE_URL = 'http://localhost:8000'

const api = {
  get: async (url) => {
    const apiKey = localStorage.getItem('edu_arena_api_key')
    try {
      const response = await fetch(`${API_BASE_URL}${url}`, {
        headers: {
          'X-API-Key': apiKey,
          'Content-Type': 'application/json'
        }
      })
      if (!response.ok) {
        throw new Error('API request failed')
      }
      return response.json()
    } catch (error) {
      // Fallback to sample data if API is not available
      console.log('Using sample courses data')
      return sampleCourses
    }
  }
}

export const courseService = {
  getCourses: async () => {
    try {
      return await api.get('/courses')
    } catch (error) {
      throw new Error('Failed to fetch courses')
    }
  },

  getCourse: async (id) => {
    try {
      const courses = await api.get('/courses')
      const course = courses.find(c => c.id === id)
      if (!course) {
        throw new Error('Course not found')
      }
      return course
    } catch (error) {
      throw new Error('Failed to fetch course')
    }
  }
}

// Navbar Component
const Navbar = () => {
  const { apiKey, clearApiKey, setShowModal } = useApiKey()

  return (
    <nav className="navbar">
      <div className="nav-container">
        <a href="/" className="logo">
          <h2>Edu-Arena</h2>
        </a>
        
        <div className="nav-links">
          <a href="/">Home</a>
          <a href="/courses">Courses</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
          
          <div className="nav-actions">
            {apiKey ? (
              <>
                <span className="api-status">API Connected</span>
                <button 
                  onClick={clearApiKey}
                  className="btn-secondary"
                >
                  Change API Key
                </button>
              </>
            ) : (
              <button 
                onClick={() => setShowModal(true)}
                className="btn-primary"
              >
                Set API Key
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

// API Key Modal Component
const ApiKeyModal = () => {
  const { showModal, setShowModal, saveApiKey } = useApiKey()
  const [apiKeyInput, setApiKeyInput] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!apiKeyInput.trim()) {
      setError('Please enter a valid API key')
      return
    }
    saveApiKey(apiKeyInput)
    setApiKeyInput('')
    setError('')
  }

  if (!showModal) return null

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button 
          className="close-btn"
          onClick={() => setShowModal(false)}
        >
          ×
        </button>
        
        <h2>Set API Key</h2>
        <p>Enter your Edu-Arena API key to access courses</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="Enter API key"
              className="form-input"
            />
            {error && <span className="error">{error}</span>}
          </div>
          
          <div className="modal-actions">
            <button type="submit" className="btn-primary">
              Save API Key
            </button>
          </div>
        </form>
        
        <div className="api-info">
          <h4>Test API Keys:</h4>
          <ul>
            <li><code>edu_arena_dev_key_2024</code> - Developer Access</li>
            <li><code>edu_arena_admin_key_2024</code> - Admin Access</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

// Course Card Component
const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <div className="course-image">
        <img 
          src={`https://picsum.photos/400/200?random=${course.id}`} 
          alt={course.title}
        />
        <div className="course-level">{course.level}</div>
      </div>
      
      <div className="course-content">
        <h3 className="course-title">{course.title}</h3>
        <p className="course-description">
          {course.description.length > 100 
            ? `${course.description.substring(0, 100)}...` 
            : course.description
          }
        </p>
        
        <div className="course-meta">
          <div className="instructor-info">
            <span className="instructor">By {course.instructor}</span>
            <span className="duration">{course.duration} hours • {course.lectures} lectures</span>
          </div>
          <span className="category">{course.category}</span>
        </div>

        <div className="course-stats">
          <div className="rating">
            <StarRating rating={Math.round(course.rating)} />
            <span className="rating-text">{course.rating} ({course.students} students)</span>
          </div>
        </div>
        
        <div className="course-footer">
          <div className="course-price">
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </div>
          <a href={`/course/${course.id}`} className="btn-primary">
            View Course
          </a>
        </div>
      </div>
    </div>
  )
}

// Home Page Component
const Home = () => {
  const { apiKey, setShowModal } = useApiKey()

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Welcome to Edu-Arena</h1>
            <p>Your gateway to quality education and skill development in AI and Machine Learning</p>
            
            {apiKey ? (
              <a href="/courses" className="btn-primary">
                Explore Courses
              </a>
            ) : (
              <button 
                onClick={() => setShowModal(true)}
                className="btn-primary"
              >
                Get Started
              </button>
            )}
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
              alt="Modern School Campus"
            />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2>Why Choose Edu-Arena?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Expert Instructors</h3>
              <p>Learn from industry professionals and academic experts with real-world experience.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚀</div>
              <h3>Hands-on Projects</h3>
              <p>Build practical skills with real projects and case studies from the AI industry.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">⏰</div>
              <h3>Flexible Learning</h3>
              <p>Learn at your own pace with lifetime access to course materials and updates.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="popular-courses">
        <div className="container">
          <h2>Popular AI Courses</h2>
          <div className="courses-preview">
            {sampleCourses.slice(0, 3).map(course => (
              <div key={course.id} className="preview-card">
                <h4>{course.title}</h4>
                <p>By {course.instructor}</p>
                <div className="preview-meta">
                  <span>{course.duration}h</span>
                  <span>{course.level}</span>
                </div>
                <div className="preview-rating">
                  <StarRating rating={Math.round(course.rating)} />
                  <span>{course.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials">
        <div className="container">
          <h2>What Our Students Say</h2>
          <div className="testimonials-grid">
            {sampleCourses.slice(0, 3).flatMap(course => course.reviews.slice(0, 1)).map((review, index) => (
              <div key={index} className="testimonial-card">
                <StarRating rating={review.rating} />
                <p className="testimonial-text">"{review.comment}"</p>
                <div className="testimonial-author">
                  <span className="author-avatar">{review.avatar}</span>
                  <div>
                    <strong>{review.student}</strong>
                    <span>Student</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

// About Us Page Component
const About = () => {
  return (
    <div className="about-container">
      <div className="about-hero">
        <h1>About Edu-Arena</h1>
        <p>Empowering learners worldwide with cutting-edge education</p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <div className="about-text">
            <h2>Our Mission</h2>
            <p>
              At Edu-Arena, we believe that quality education should be accessible to everyone, everywhere. 
              Our mission is to democratize learning by providing world-class courses in emerging technologies 
              like Artificial Intelligence, Machine Learning, and Data Science.
            </p>
            <p>
              Founded in 2020, we've helped over 50,000 students from 120+ countries advance their careers 
              and acquire skills that matter in today's digital economy.
            </p>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Team collaboration"
            />
          </div>
        </div>

        <div className="about-section reverse">
          <div className="about-text">
            <h2>Our Vision</h2>
            <p>
              We envision a world where anyone, regardless of their background or location, can access 
              the education they need to thrive in the 21st century. Through innovative technology and 
              expert-led instruction, we're building the future of education today.
            </p>
            <p>
              Our platform combines the best of online learning with practical, project-based approaches 
              that ensure our students are job-ready upon completion.
            </p>
          </div>
          <div className="about-image">
            <img 
              src="https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Students learning"
            />
          </div>
        </div>

        <div className="stats-section">
          <h2>Our Impact</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <h3>50,000+</h3>
              <p>Students Enrolled</p>
            </div>
            <div className="stat-card">
              <h3>120+</h3>
              <p>Countries Reached</p>
            </div>
            <div className="stat-card">
              <h3>98%</h3>
              <p>Completion Rate</p>
            </div>
            <div className="stat-card">
              <h3>4.9/5</h3>
              <p>Student Rating</p>
            </div>
          </div>
        </div>

        <div className="team-section">
          <h2>Meet Our Leadership</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-avatar">👨‍💼</div>
              <h4>Dr. Sarah Chen</h4>
              <p>Chief Academic Officer</p>
              <span>Former AI Researcher at Google</span>
            </div>
            <div className="team-member">
              <div className="member-avatar">👩‍💻</div>
              <h4>Prof. Alex Rodriguez</h4>
              <p>Head of Curriculum</p>
              <span>Stanford University Professor</span>
            </div>
            <div className="team-member">
              <div className="member-avatar">👨‍🎓</div>
              <h4>Dr. Michael Thompson</h4>
              <p>Director of Learning</p>
              <span>PhD in Computer Science</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Courses Page Component
const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { apiKey } = useApiKey()

  useEffect(() => {
    if (apiKey) {
      loadCourses()
    }
  }, [apiKey])

  const loadCourses = async () => {
    try {
      setLoading(true)
      const data = await courseService.getCourses()
      setCourses(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!apiKey) {
    return (
      <div className="courses-container">
        <div className="api-warning">
          <h2>API Key Required</h2>
          <p>Please set your API key to access courses</p>
        </div>
      </div>
    )
  }

  return (
    <div className="courses-container">
      <div className="courses-header">
        <h1>AI & Machine Learning Courses</h1>
        <p className="courses-subtitle">Master the future of technology with our comprehensive AI curriculum</p>
        <button onClick={loadCourses} className="btn-secondary">
          Refresh Courses
        </button>
      </div>

      {loading && <div className="loading">Loading courses...</div>}
      
      {error && (
        <div className="error-message">
          <p>{error}</p>
          <button onClick={loadCourses} className="btn-primary">
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && (
        <div className="courses-grid">
          {courses.map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      )}

      {!loading && !error && courses.length === 0 && (
        <div className="no-courses">
          <h3>No courses available</h3>
          <p>Check back later for new courses</p>
        </div>
      )}
    </div>
  )
}

// Contact Page Component
const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    
    // Reset success message after 3 seconds
    setTimeout(() => setIsSubmitted(false), 3000)
  }

  return (
    <div className="contact-container">
      <div className="contact-hero">
        <h1>Contact Us</h1>
        <p>Get in touch with our team for any questions or support</p>
      </div>

      <div className="contact-content">
        <div className="contact-info">
          <h2>Get In Touch</h2>
          <div className="contact-method">
            <h3>📧 Email</h3>
            <p>support@edu-arena.com</p>
          </div>
          <div className="contact-method">
            <h3>📞 Phone</h3>
            <p>+1 (555) 123-4567</p>
          </div>
          <div className="contact-method">
            <h3>📍 Address</h3>
            <p>123 Tech Park Drive<br />San Francisco, CA 94107</p>
          </div>
          <div className="contact-method">
            <h3>🕒 Office Hours</h3>
            <p>Monday - Friday: 9:00 AM - 6:00 PM PST</p>
          </div>
        </div>

        <div className="contact-form-container">
          <h2>Send us a Message</h2>
          {isSubmitted && (
            <div className="success-message">
              Thank you for your message! We'll get back to you soon.
            </div>
          )}
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                className="form-textarea"
                rows="5"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn-primary">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

// Course Detail Page Component
const CourseDetail = () => {
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { apiKey } = useApiKey()

  // Get course ID from URL
  const getCourseIdFromUrl = () => {
    const path = window.location.pathname
    const parts = path.split('/')
    return parts[parts.length - 1]
  }

  useEffect(() => {
    if (apiKey) {
      loadCourse()
    }
  }, [apiKey])

  const loadCourse = async () => {
    const courseId = getCourseIdFromUrl()
    if (!courseId || courseId === 'course') {
      setError('Course not found')
      setLoading(false)
      return
    }

    try {
      setLoading(true)
      const data = await courseService.getCourse(courseId)
      setCourse(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!apiKey) {
    return (
      <div className="course-detail">
        <div className="api-warning">
          <h2>API Key Required</h2>
          <p>Please set your API key to view course details</p>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="course-detail">
        <div className="loading">Loading course details...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="course-detail">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
          <button onClick={loadCourse} className="btn-primary">
            Try Again
          </button>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="course-detail">
        <div className="no-course">
          <h2>Course not found</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="course-detail">
      <div className="course-hero">
        <img 
          src={`https://picsum.photos/1200/400?random=${course.id}`} 
          alt={course.title}
        />
        <div className="course-hero-content">
          <h1>{course.title}</h1>
          <p className="course-instructor">By {course.instructor}</p>
          <div className="hero-stats">
            <span><StarRating rating={Math.round(course.rating)} size="large" /> {course.rating} Rating</span>
            <span>👥 {course.students} Students</span>
            <span>🕒 {course.duration} Hours</span>
            <span>📚 {course.lectures} Lectures</span>
          </div>
        </div>
      </div>

      <div className="course-content">
        <div className="course-info">
          <div className="course-description">
            <h2>Course Description</h2>
            <p>{course.description}</p>
            
            <div className="what-you-learn">
              <h3>What You'll Learn</h3>
              <ul>
                <li>Master fundamental concepts and advanced techniques</li>
                <li>Build real-world projects and applications</li>
                <li>Understand the mathematics behind the algorithms</li>
                <li>Deploy models to production environments</li>
                <li>Optimize models for performance and accuracy</li>
                <li>Stay updated with latest industry trends</li>
              </ul>
            </div>

            {/* Reviews Section */}
            <div className="reviews-section">
              <h3>Student Reviews</h3>
              <div className="reviews-grid">
                {course.reviews.map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </div>

          <div className="course-details">
            <div className="detail-card">
              <h3>Course Details</h3>
              <div className="detail-item">
                <strong>Instructor:</strong> {course.instructor}
              </div>
              <div className="detail-item">
                <strong>Category:</strong> {course.category}
              </div>
              <div className="detail-item">
                <strong>Level:</strong> {course.level}
              </div>
              <div className="detail-item">
                <strong>Duration:</strong> {course.duration} hours
              </div>
              <div className="detail-item">
                <strong>Lectures:</strong> {course.lectures} sessions
              </div>
              <div className="detail-item">
                <strong>Students:</strong> {course.students} enrolled
              </div>
              <div className="detail-item">
                <strong>Rating:</strong> 
                <span className="rating-display">
                  <StarRating rating={Math.round(course.rating)} /> {course.rating}/5
                </span>
              </div>
              <div className="detail-item">
                <strong>Price:</strong> 
                <span className={`price ${course.price === 0 ? 'free' : ''}`}>
                  {course.price === 0 ? 'Free' : `$${course.price}`}
                </span>
              </div>
            </div>

            <button className="btn-primary enroll-btn">
              Enroll Now - {course.price === 0 ? 'Free' : `$${course.price}`}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// Main App Component
function App() {
  return (
    <ApiKeyProvider>
      <Router>
        <div className="App">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/course/:id" element={<CourseDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>
          <ApiKeyModal />
        </div>
      </Router>
    </ApiKeyProvider>
  )
}

export default App