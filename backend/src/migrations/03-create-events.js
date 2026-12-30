module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('events', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      title: {
        type: Sequelize.STRING(150),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      date: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      end_date: {
        type: Sequelize.DATEONLY,
        allowNull: true
      },
      location: {
        type: Sequelize.STRING(200),
        allowNull: true
      },
      type: {
        type: Sequelize.ENUM('tournament', 'training', 'camp', 'social'),
        defaultValue: 'training'
      },
      is_public: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      image: {
        type: Sequelize.STRING(500),
        allowNull: true
      },
      max_participants: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      registered_count: {
        type: Sequelize.INTEGER,
        defaultValue: 0
      },
      age_groups: {
        type: Sequelize.ARRAY(Sequelize.STRING(15)),
        allowNull: true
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
    await queryInterface.addIndex('events', ['date']);
    await queryInterface.addIndex('events', ['is_public']);
    await queryInterface.addIndex('events', ['type']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('events');
  }
};