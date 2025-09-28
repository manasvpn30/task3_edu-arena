import pool from '../config/database.js';

// Get all courses
export const getCourses = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT c.*, 
             COALESCE(
               (SELECT JSON_AGG(
                 JSON_BUILD_OBJECT(
                   'id', r.id,
                   'student_name', r.student_name,
                   'rating', r.rating,
                   'comment', r.comment,
                   'avatar', r.avatar,
                   'review_date', r.review_date
                 )
               ) 
               FROM reviews r 
               WHERE r.course_id = c.id
               ), '[]'::JSON
             ) as reviews
      FROM courses c
      ORDER BY c.created_at DESC
    `);

    res.json({
      success: true,
      data: result.rows,
      count: result.rows.length
    });
  } catch (error) {
    console.error('Error fetching courses:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch courses',
      error: error.message
    });
  }
};

// Get single course by ID
export const getCourseById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const result = await pool.query(`
      SELECT c.*, 
             COALESCE(
               (SELECT JSON_AGG(
                 JSON_BUILD_OBJECT(
                   'id', r.id,
                   'student_name', r.student_name,
                   'rating', r.rating,
                   'comment', r.comment,
                   'avatar', r.avatar,
                   'review_date', r.review_date
                 )
               ) 
               FROM reviews r 
               WHERE r.course_id = c.id
               ), '[]'::JSON
             ) as reviews
      FROM courses c
      WHERE c.id = $1
    `, [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.json({
      success: true,
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error fetching course:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch course',
      error: error.message
    });
  }
};

// Create new course (Admin only)
export const createCourse = async (req, res) => {
  try {
    const {
      title,
      description,
      instructor,
      price,
      duration,
      category,
      level = 'Intermediate',
      students = 0,
      rating = 0,
      lectures = 0
    } = req.body;

    const result = await pool.query(
      `INSERT INTO courses (title, description, instructor, price, duration, category, level, students, rating, lectures) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10) 
       RETURNING *`,
      [title, description, instructor, price, duration, category, level, students, rating, lectures]
    );

    res.status(201).json({
      success: true,
      message: 'Course created successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error creating course:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create course',
      error: error.message
    });
  }
};

// Update course (Admin only)
export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const allowedFields = ['title', 'description', 'instructor', 'price', 'duration', 'category', 'level', 'students', 'rating', 'lectures'];
    const updateFields = [];
    const values = [];
    let paramCount = 1;

    for (const field of allowedFields) {
      if (updates[field] !== undefined) {
        updateFields.push(`${field} = $${paramCount}`);
        values.push(updates[field]);
        paramCount++;
      }
    }

    if (updateFields.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields to update'
      });
    }

    updateFields.push('updated_at = CURRENT_TIMESTAMP');
    values.push(id);

    const query = `UPDATE courses SET ${updateFields.join(', ')} WHERE id = $${paramCount} RETURNING *`;
    
    const result = await pool.query(query, values);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.json({
      success: true,
      message: 'Course updated successfully',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error updating course:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update course',
      error: error.message
    });
  }
};

// Delete course (Admin only)
export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query('DELETE FROM courses WHERE id = $1 RETURNING *', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Course not found'
      });
    }

    res.json({
      success: true,
      message: 'Course deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting course:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete course',
      error: error.message
    });
  }
};