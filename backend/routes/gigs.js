const express = require('express');
const { body, validationResult, query } = require('express-validator');
const Gig = require('../models/Gig');
const { auth, optionalAuth } = require('../middleware/auth');

const router = express.Router();

// @route   GET /api/gigs
// @desc    Get all gigs with filtering and pagination
// @access  Public (with optional auth)
router.get('/', optionalAuth, [
  query('page').optional().isInt({ min: 1 }).withMessage('Page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 50 }).withMessage('Limit must be between 1 and 50'),
  query('category').optional().isIn(['academic', 'delivery', 'errands', 'tutoring', 'creative', 'technical', 'other']),
  query('status').optional().isIn(['open', 'in-progress', 'completed', 'cancelled']),
  query('minBudget').optional().isFloat({ min: 0 }),
  query('maxBudget').optional().isFloat({ min: 0 }),
  query('search').optional().trim(),
  query('sortBy').optional().isIn(['createdAt', 'deadline', 'budget', 'views']),
  query('sortOrder').optional().isIn(['asc', 'desc'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const {
      page = 1,
      limit = 10,
      category,
      status = 'open',
      minBudget,
      maxBudget,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build filter object
    const filter = { status };
    
    if (category) filter.category = category;
    if (minBudget || maxBudget) {
      filter['budget.amount'] = {};
      if (minBudget) filter['budget.amount'].$gte = parseFloat(minBudget);
      if (maxBudget) filter['budget.amount'].$lte = parseFloat(maxBudget);
    }

    // Build search query
    if (search) {
      filter.$text = { $search: search };
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'asc' ? 1 : -1;

    // Calculate skip value for pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const gigs = await Gig.find(filter)
      .populate('postedBy', 'username firstName lastName avatar rating')
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    // Get total count for pagination
    const total = await Gig.countDocuments(filter);

    // Add user-specific data if authenticated
    if (req.user) {
      gigs.forEach(gig => {
        gig.canApply = gig.postedBy._id.toString() !== req.user._id.toString() &&
                       !gig.applications.some(app => app.applicant.toString() === req.user._id.toString());
        gig.hasApplied = gig.applications.some(app => app.applicant.toString() === req.user._id.toString());
      });
    }

    res.json({
      gigs,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalItems: total,
        itemsPerPage: parseInt(limit)
      }
    });

  } catch (error) {
    console.error('Get gigs error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   GET /api/gigs/:id
// @desc    Get gig by ID
// @access  Public (with optional auth)
router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id)
      .populate('postedBy', 'username firstName lastName avatar rating university')
      .populate('assignedTo', 'username firstName lastName avatar')
      .populate('applications.applicant', 'username firstName lastName avatar rating');

    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Increment view count
    gig.views += 1;
    await gig.save();

    // Add user-specific data if authenticated
    if (req.user) {
      gig.canApply = gig.canApply(req.user._id);
      gig.hasApplied = gig.applications.some(app => app.applicant._id.toString() === req.user._id.toString());
      gig.isOwner = gig.postedBy._id.toString() === req.user._id.toString();
    }

    res.json({ gig });

  } catch (error) {
    console.error('Get gig error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid gig ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/gigs
// @desc    Create a new gig
// @access  Private
router.post('/', auth, [
  body('title')
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('description')
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Description must be between 20 and 1000 characters'),
  body('category')
    .isIn(['academic', 'delivery', 'errands', 'tutoring', 'creative', 'technical', 'other'])
    .withMessage('Invalid category'),
  body('budget.amount')
    .isFloat({ min: 1 })
    .withMessage('Budget amount must be at least 1'),
  body('budget.type')
    .isIn(['fixed', 'hourly', 'negotiable'])
    .withMessage('Invalid budget type'),
  body('location.address')
    .trim()
    .notEmpty()
    .withMessage('Location address is required'),
  body('location.campus')
    .trim()
    .notEmpty()
    .withMessage('Campus is required'),
  body('deadline')
    .isISO8601()
    .withMessage('Invalid deadline format'),
  body('estimatedDuration')
    .optional()
    .isFloat({ min: 0.5, max: 168 })
    .withMessage('Estimated duration must be between 0.5 and 168 hours')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const gigData = {
      ...req.body,
      postedBy: req.user._id
    };

    const gig = new Gig(gigData);
    await gig.save();

    // Populate user data for response
    await gig.populate('postedBy', 'username firstName lastName avatar');

    res.status(201).json({
      message: 'Gig created successfully',
      gig
    });

  } catch (error) {
    console.error('Create gig error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/gigs/:id
// @desc    Update a gig
// @access  Private (owner only)
router.put('/:id', auth, [
  body('title')
    .optional()
    .trim()
    .isLength({ min: 5, max: 100 })
    .withMessage('Title must be between 5 and 100 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 20, max: 1000 })
    .withMessage('Description must be between 20 and 1000 characters'),
  body('budget.amount')
    .optional()
    .isFloat({ min: 1 })
    .withMessage('Budget amount must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const gig = await Gig.findById(req.params.id);
    
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Check ownership
    if (gig.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to update this gig' });
    }

    // Only allow updates if gig is still open
    if (gig.status !== 'open') {
      return res.status(400).json({ message: 'Cannot update gig that is not open' });
    }

    // Update gig
    Object.assign(gig, req.body);
    await gig.save();

    res.json({
      message: 'Gig updated successfully',
      gig
    });

  } catch (error) {
    console.error('Update gig error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid gig ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   DELETE /api/gigs/:id
// @desc    Delete a gig
// @access  Private (owner only)
router.delete('/:id', auth, async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);
    
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Check ownership
    if (gig.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this gig' });
    }

    // Only allow deletion if gig is still open
    if (gig.status !== 'open') {
      return res.status(400).json({ message: 'Cannot delete gig that is not open' });
    }

    await gig.remove();

    res.json({ message: 'Gig deleted successfully' });

  } catch (error) {
    console.error('Delete gig error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid gig ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   POST /api/gigs/:id/apply
// @desc    Apply for a gig
// @access  Private
router.post('/:id/apply', auth, [
  body('proposal')
    .trim()
    .isLength({ min: 10, max: 500 })
    .withMessage('Proposal must be between 10 and 500 characters'),
  body('proposedAmount')
    .optional()
    .isFloat({ min: 1 })
    .withMessage('Proposed amount must be at least 1')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const gig = await Gig.findById(req.params.id);
    
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Check if user can apply
    if (!gig.canApply(req.user._id)) {
      return res.status(400).json({ message: 'Cannot apply for this gig' });
    }

    const application = {
      applicant: req.user._id,
      proposal: req.body.proposal,
      proposedAmount: req.body.proposedAmount
    };

    gig.applications.push(application);
    await gig.save();

    res.json({
      message: 'Application submitted successfully',
      application
    });

  } catch (error) {
    console.error('Apply for gig error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid gig ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// @route   PUT /api/gigs/:id/assign
// @desc    Assign gig to an applicant
// @access  Private (owner only)
router.put('/:id/assign', auth, [
  body('applicantId')
    .notEmpty()
    .withMessage('Applicant ID is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array() 
      });
    }

    const gig = await Gig.findById(req.params.id);
    
    if (!gig) {
      return res.status(404).json({ message: 'Gig not found' });
    }

    // Check ownership
    if (gig.postedBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to assign this gig' });
    }

    // Check if gig is open
    if (gig.status !== 'open') {
      return res.status(400).json({ message: 'Gig is not open for assignment' });
    }

    const { applicantId } = req.body;

    // Find the application
    const application = gig.applications.find(app => 
      app.applicant.toString() === applicantId
    );

    if (!application) {
      return res.status(400).json({ message: 'Application not found' });
    }

    // Update gig status and assignee
    gig.status = 'in-progress';
    gig.assignedTo = applicantId;

    // Update application status
    application.status = 'accepted';

    // Reject other applications
    gig.applications.forEach(app => {
      if (app.applicant.toString() !== applicantId) {
        app.status = 'rejected';
      }
    });

    await gig.save();

    res.json({
      message: 'Gig assigned successfully',
      gig
    });

  } catch (error) {
    console.error('Assign gig error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid gig ID' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router; 