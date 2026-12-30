module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('news', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      title: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      slug: {
        type: Sequelize.STRING(255),
        allowNull: false,
        unique: true
      },
      excerpt: {
        type: Sequelize.STRING(300),
        allowNull: true
      },
      content: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      featured_image: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      category: {
        type: Sequelize.ENUM('match', 'announcement', 'academy', 'press'),
        defaultValue: 'announcement'
      },
      status: {
        type: Sequelize.ENUM('draft', 'published', 'archived'),
        defaultValue: 'draft'
      },
      publish_date: {
        type: Sequelize.DATE,
        allowNull: true
      },
      tags: {
        type: Sequelize.ARRAY(Sequelize.STRING(30)),
        defaultValue: []
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      }
    });

    // Add indexes
    await queryInterface.addIndex('news', ['title']);
    await queryInterface.addIndex('news', ['slug']);
    await queryInterface.addIndex('news', ['category']);
    await queryInterface.addIndex('news', ['status']);
    await queryInterface.addIndex('news', ['publish_date']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('news');
  }
};