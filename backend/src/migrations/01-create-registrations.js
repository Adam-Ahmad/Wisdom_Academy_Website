module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('registrations', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      first_name: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      last_name: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      dob: {
        type: Sequelize.DATEONLY,
        allowNull: false
      },
      age_group: {
        type: Sequelize.ENUM('U8', 'U10', 'U12', 'U15', 'U16', 'U18', 'Senior'),
        allowNull: false
      },
      parent_name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      parent_email: {
        type: Sequelize.STRING(255),
        allowNull: false
      },
      phone: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      emergency_contact: {
        type: Sequelize.STRING(20),
        allowNull: true
      },
      position: {
        type: Sequelize.ENUM('goalkeeper', 'defender', 'midfielder', 'forward', 'flexible'),
        allowNull: true
      },
      experience: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      medical_notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      gender: {
        type: Sequelize.ENUM('male', 'female', 'other'),
        allowNull: true
      },
      status: {
        type: Sequelize.ENUM('pending', 'approved', 'rejected', 'waitlisted'),
        defaultValue: 'pending'
      },
      notes: {
        type: Sequelize.TEXT,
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
    await queryInterface.addIndex('registrations', ['age_group']);
    await queryInterface.addIndex('registrations', ['parent_email']);
    await queryInterface.addIndex('registrations', ['status']);
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('registrations');
  }
};