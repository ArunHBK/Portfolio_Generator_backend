const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Portfolio = require('../models/Portfolio');
const User = require('../models/User');

const router = express.Router();

// Authentication middleware
const authenticateToken = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token. User not found.'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      success: false,
      message: 'Invalid token.'
    });
  }
};

// @route   GET /api/portfolio
// @desc    Get user's portfolio
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne({ userId: req.user._id });
    
    if (!portfolio) {
      // Create default portfolio if none exists
      portfolio = new Portfolio({
        userId: req.user._id,
        personalInfo: {
          name: req.user.name,
          title: 'Professional Title', // Provide default value for required field
          email: req.user.email,
          phone: '',
          location: '',
          summary: 'Professional summary to be updated' // Provide default value for required field
        },
        experience: [],
        education: [],
        skills: [],
        projects: []
      });
      
      await portfolio.save();
    }

    res.status(200).json({
      success: true,
      data: { portfolio }
    });

  } catch (error) {
    console.error('Get portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving portfolio'
    });
  }
});

// @route   PUT /api/portfolio
// @desc    Update user's portfolio
// @access  Private
router.put('/', authenticateToken, async (req, res) => {
  try {
    const portfolioData = req.body;
    
    let portfolio = await Portfolio.findOne({ userId: req.user._id });
    
    if (!portfolio) {
      portfolio = new Portfolio({
        userId: req.user._id,
        ...portfolioData
      });
    } else {
      Object.assign(portfolio, portfolioData);
    }
    
    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Portfolio updated successfully',
      data: { portfolio }
    });

  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating portfolio'
    });
  }
});

// @route   POST /api/portfolio/share
// @desc    Generate shareable link for portfolio
// @access  Private
router.post('/share', authenticateToken, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }

    // Generate unique share ID if it doesn't exist
    if (!portfolio.shareId) {
      portfolio.shareId = require('crypto').randomBytes(16).toString('hex');
    }
    
    portfolio.isPublic = true;
    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Portfolio sharing enabled',
      data: {
        shareId: portfolio.shareId,
        shareUrl: `${process.env.FRONTEND_URL}/share/${portfolio.shareId}`
      }
    });

  } catch (error) {
    console.error('Share portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error sharing portfolio'
    });
  }
});

// @route   GET /api/portfolio/share/:shareId
// @desc    Get shared portfolio by share ID
// @access  Public
router.get('/share/:shareId', async (req, res) => {
  try {
    const { shareId } = req.params;
    
    const portfolio = await Portfolio.findOne({ 
      shareId, 
      isPublic: true 
    }).populate('userId', 'name');

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Shared portfolio not found or not public'
      });
    }

    // Increment view count
    portfolio.views += 1;
    await portfolio.save();

    res.status(200).json({
      success: true,
      data: { portfolio }
    });

  } catch (error) {
    console.error('Get shared portfolio error:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving shared portfolio'
    });
  }
});

// @route   DELETE /api/portfolio/share
// @desc    Disable portfolio sharing
// @access  Private
router.delete('/share', authenticateToken, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user._id });
    
    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: 'Portfolio not found'
      });
    }

    portfolio.isPublic = false;
    await portfolio.save();

    res.status(200).json({
      success: true,
      message: 'Portfolio sharing disabled'
    });

  } catch (error) {
    console.error('Disable sharing error:', error);
    res.status(500).json({
      success: false,
      message: 'Error disabling portfolio sharing'
    });
  }
});

module.exports = router;
