const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  personalInfo: {
    name: { type: String, required: true },
    title: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    location: { type: String },
    summary: { type: String, required: true },
    linkedin: { type: String },
    github: { type: String },
    website: { type: String },
    socialLinks: {
      twitter: { type: String },
      instagram: { type: String },
      behance: { type: String },
      dribbble: { type: String },
      medium: { type: String },
      stackoverflow: { type: String }
    }
  },
  experience: [{
    company: { type: String, required: true },
    position: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    current: { type: Boolean, default: false },
    description: { type: String },
    achievements: [{ type: String }],
    technologies: [{ type: String }]
  }],
  education: [{
    institution: { type: String, required: true },
    degree: { type: String, required: true },
    field: { type: String },
    startDate: { type: Date, required: true },
    endDate: { type: Date },
    current: { type: Boolean, default: false },
    gpa: { type: String },
    description: { type: String }
  }],
  skills: [{
    name: { type: String, required: true },
    level: { 
      type: mongoose.Schema.Types.Mixed, // Allow both string and number
      required: true,
      validate: {
        validator: function(value) {
          // Accept string enum values
          if (typeof value === 'string') {
            return ['Beginner', 'Intermediate', 'Advanced', 'Expert'].includes(value);
          }
          // Accept numeric values 1-5
          if (typeof value === 'number') {
            return value >= 1 && value <= 5;
          }
          return false;
        },
        message: 'Level must be either a number (1-5) or one of: Beginner, Intermediate, Advanced, Expert'
      }
    },
    category: { type: String, required: true }
  }],
  projects: [{
    name: { type: String, required: true },
    description: { type: String, required: true },
    technologies: [{ type: String }],
    liveUrl: { type: String },
    githubUrl: { type: String },
    image: { type: String },
    featured: { type: Boolean, default: false },
    startDate: { type: Date },
    endDate: { type: Date }
  }],
  template: {
    name: { type: String, default: 'modern' },
    theme: { type: String, default: 'blue' },
    layout: { type: String, default: 'single-page' }
  },
  isPublic: {
    type: Boolean,
    default: false
  },
  shareId: {
    type: String,
    unique: true,
    sparse: true // Allows null values while maintaining uniqueness
  },
  views: {
    type: Number,
    default: 0
  },
  lastModified: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update lastModified on save
portfolioSchema.pre('save', function(next) {
  this.lastModified = new Date();
  next();
});

// Index for performance
portfolioSchema.index({ userId: 1 });
portfolioSchema.index({ shareId: 1 });
portfolioSchema.index({ isPublic: 1 });
portfolioSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);
