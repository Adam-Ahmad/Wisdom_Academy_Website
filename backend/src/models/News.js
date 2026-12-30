const { DataTypes } = require('sequelize');
const slugify = require('slugify');

module.exports = (sequelize) => {
  const News = sequelize.define('News', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      trim: true
    },
    slug: {
      type: DataTypes.STRING(255),
      unique: true,
      lowercase: true
    },
    excerpt: {
      type: DataTypes.STRING(300),
      validate: { len: [0, 300] }
    },
    content: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    featuredImage: {
      type: DataTypes.STRING(500),
      trim: true
    },
    category: {
      type: DataTypes.ENUM('match', 'announcement', 'academy', 'press'),
      defaultValue: 'announcement'
    },
    status: {
      type: DataTypes.ENUM('draft', 'published', 'archived'),
      defaultValue: 'draft'
    },
    publishDate: {
      type: DataTypes.DATE
    },
    tags: {
      type: DataTypes.ARRAY(DataTypes.STRING(30)),
      defaultValue: []
    }
  }, {
    tableName: 'news',
    timestamps: true,
    hooks: {
      beforeSave: (news) => {
        if (news.changed('title') && !news.slug) {
          news.slug = slugify(news.title, { lower: true, strict: true }) + '-' + Date.now().toString(36);
        }
        if (news.status === 'published' && !news.publishDate) {
          news.publishDate = new Date();
        }
      }
    },
    indexes: [
      { fields: ['title'] },
      { fields: ['slug'] },
      { fields: ['category'] },
      { fields: ['status'] },
      { fields: ['publish_date'] }
    ]
  });

  return News;
};