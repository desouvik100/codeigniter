const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const Teacher = require('../models/Teacher');
const auth = require('../middleware/auth');

const router = express.Router();

// All routes are protected
router.use(auth);

// @route   GET /api/teachers
// @desc    Get all teachers with user data
// @access  Private
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const teachers = await Teacher.find({ isActive: true })
      .populate('userId', 'email firstName lastName isActive createdAt')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Teacher.countDocuments({ isActive: true });

    res.json({
      success: true,
      data: {
        teachers,
        pagination: {
          current: page,
          pages: Math.ceil(total / limit),
          total,
          limit
        }
      }
    });
  } catch (error) {
    console.error('Get teachers error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching teachers'
    });
  }
});

// @route   GET /api/teachers/:id
// @desc    Get single teacher by ID
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate('userId', 'email firstName lastName isActive createdAt');

    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      });
    }

    res.json({
      success: true,
      data: { teacher }
    });
  } catch (error) {
    console.error('Get teacher error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching teacher'
    });
  }
});

// @route   POST /api/teachers
// @desc    Create new teacher with user data (single API for both tables)
// @access  Private
router.post('/', [
  body('email').isEmail().normalizeEmail().withMessage('Please enter a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('firstName').trim().isLength({ min: 2 }).withMessage('First name must be at least 2 characters'),
  body('lastName').trim().isLength({ min: 2 }).withMessage('Last name must be at least 2 characters'),
  body('subject').trim().isLength({ min: 2 }).withMessage('Subject must be at least 2 characters'),
  body('department').trim().isLength({ min: 2 }).withMessage('Department must be at least 2 characters'),
  body('experienceYears').optional().isInt({ min: 0 }).withMessage('Experience years must be a positive number'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be a positive number'),
  body('phone').optional().isMobilePhone().withMessage('Please enter a valid phone number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      email, password, firstName, lastName,
      subject, department, experienceYears, qualification,
      phone, address, salary, hireDate, specializations
    } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email'
      });
    }

    // Create user first
    const user = new User({
      email,
      password,
      firstName,
      lastName,
      role: 'teacher'
    });

    const savedUser = await user.save();

    // Create teacher record
    const teacher = new Teacher({
      userId: savedUser._id,
      subject,
      department,
      experienceYears: experienceYears || 0,
      qualification,
      phone,
      address,
      salary,
      hireDate: hireDate ? new Date(hireDate) : new Date(),
      specializations: specializations || []
    });

    const savedTeacher = await teacher.save();

    // Populate user data for response
    await savedTeacher.populate('userId', 'email firstName lastName isActive createdAt');

    res.status(201).json({
      success: true,
      message: 'Teacher created successfully',
      data: { teacher: savedTeacher }
    });
  } catch (error) {
    console.error('Create teacher error:', error);
    
    // If teacher creation fails, clean up the user
    if (error.name === 'ValidationError' && req.body.email) {
      await User.findOneAndDelete({ email: req.body.email });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating teacher'
    });
  }
});

// @route   PUT /api/teachers/:id
// @desc    Update teacher
// @access  Private
router.put('/:id', [
  body('subject').optional().trim().isLength({ min: 2 }).withMessage('Subject must be at least 2 characters'),
  body('department').optional().trim().isLength({ min: 2 }).withMessage('Department must be at least 2 characters'),
  body('experienceYears').optional().isInt({ min: 0 }).withMessage('Experience years must be a positive number'),
  body('salary').optional().isFloat({ min: 0 }).withMessage('Salary must be a positive number'),
  body('phone').optional().isMobilePhone().withMessage('Please enter a valid phone number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      });
    }

    const {
      subject, department, experienceYears, qualification,
      phone, address, salary, hireDate, specializations,
      firstName, lastName
    } = req.body;

    // Update teacher data
    const teacherUpdateData = {};
    if (subject) teacherUpdateData.subject = subject;
    if (department) teacherUpdateData.department = department;
    if (experienceYears !== undefined) teacherUpdateData.experienceYears = experienceYears;
    if (qualification) teacherUpdateData.qualification = qualification;
    if (phone) teacherUpdateData.phone = phone;
    if (address) teacherUpdateData.address = address;
    if (salary !== undefined) teacherUpdateData.salary = salary;
    if (hireDate) teacherUpdateData.hireDate = new Date(hireDate);
    if (specializations) teacherUpdateData.specializations = specializations;

    const updatedTeacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      teacherUpdateData,
      { new: true, runValidators: true }
    ).populate('userId', 'email firstName lastName isActive createdAt');

    // Update user data if provided
    if (firstName || lastName) {
      const userUpdateData = {};
      if (firstName) userUpdateData.firstName = firstName;
      if (lastName) userUpdateData.lastName = lastName;

      await User.findByIdAndUpdate(
        teacher.userId,
        userUpdateData,
        { runValidators: true }
      );

      // Re-populate with updated user data
      await updatedTeacher.populate('userId', 'email firstName lastName isActive createdAt');
    }

    res.json({
      success: true,
      message: 'Teacher updated successfully',
      data: { teacher: updatedTeacher }
    });
  } catch (error) {
    console.error('Update teacher error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating teacher'
    });
  }
});

// @route   DELETE /api/teachers/:id
// @desc    Delete teacher (soft delete)
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);
    if (!teacher) {
      return res.status(404).json({
        success: false,
        message: 'Teacher not found'
      });
    }

    // Soft delete - set isActive to false
    await Teacher.findByIdAndUpdate(req.params.id, { isActive: false });
    await User.findByIdAndUpdate(teacher.userId, { isActive: false });

    res.json({
      success: true,
      message: 'Teacher deleted successfully'
    });
  } catch (error) {
    console.error('Delete teacher error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while deleting teacher'
    });
  }
});

module.exports = router;