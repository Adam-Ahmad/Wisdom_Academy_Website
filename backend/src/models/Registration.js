const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Registration = sequelize.define('Registration', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    firstName: {
      type: DataTypes.STRING(50),
      allowNull: false,
      trim: true
    },
    lastName: {
      type: DataTypes.STRING(50),
      allowNull: false,
      trim: true
    },
    dob: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    ageGroup: {
      type: DataTypes.ENUM('U8', 'U10', 'U12', 'U15', 'U16', 'U18', 'Senior'),
      allowNull: false
    },
    parentName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      trim: true
    },
    parentEmail: {
      type: DataTypes.STRING(255),
      allowNull: false,
      lowercase: true,
      trim: true,
      validate: { isEmail: true }
    },
    phone: {
      type: DataTypes.STRING(20),
      trim: true
    },
    emergencyContact: {
      type: DataTypes.STRING(20),
      trim: true
    },
    position: {
      type: DataTypes.ENUM('goalkeeper', 'defender', 'midfielder', 'forward', 'flexible'),
      trim: true
    },
    experience: {
      type: DataTypes.TEXT,
      validate: { len: [0, 1000] }
    },
    medicalNotes: {
      type: DataTypes.TEXT,
      validate: { len: [0, 1000] }
    },
    gender: {
      type: DataTypes.ENUM('male', 'female', 'other'),
      trim: true
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected', 'waitlisted'),
      defaultValue: 'pending'
    },
    notes: {
      type: DataTypes.TEXT,
      validate: { len: [0, 500] }
    }
  }, {
    tableName: 'registrations',
    timestamps: true,
    indexes: [
      { fields: ['age_group'] },
      { fields: ['parent_email'] },
      { fields: ['status'] }
    ],
    getterMethods: {
      age() {
        if (!this.dob) return null;
        const today = new Date();
        const birthDate = new Date(this.dob);
        let age = today.getFullYear() - birthDate.getFullYear();
        const m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
          age--;
        }
        return age;
      }
    }
  });

  return Registration;
};