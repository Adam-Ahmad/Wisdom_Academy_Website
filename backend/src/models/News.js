const mongoose = require('mongoose');
const slugify = require('slugify');

const newsSchema = new mongoose.Schema({
  title: { type: String, required: true, index: true, trim: true },
  slug: { type: String, unique: true, lowercase: true, index: true },
  excerpt: { type: String, maxlength: 300 },
  content: { type: String, required: true },
  featuredImage: { type: String, trim: true },
  category: {
    type: String,
    enum: ['match', 'announcement', 'academy', 'press'],
    default: 'announcement',
    index: true
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft',
    index: true
  },
  publishDate: { type: Date, index: true },
  tags: [{ type: String, trim: true, maxlength: 30 }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Generate slug from title before saving
newsSchema.pre('save', function(next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true }) + '-' + Date.now().toString(36);
  }
  if (this.status === 'published' && !this.publishDate) {
    this.publishDate = new Date();
  }
  next();
});

module.exports = mongoose.model('News', newsSchema);