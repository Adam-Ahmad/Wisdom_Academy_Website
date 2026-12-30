const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Event = sequelize.define('Event', {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    title: {
      type: DataTypes.STRING(150),
      allowNull: false,
      trim: true
    },
    description: {
      type: DataTypes.TEXT,
      trim: true
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    endDate: {
      type: DataTypes.DATEONLY
    },
    location: {
      type: DataTypes.STRING(200),
      trim: true
    },
    type: {
      type: DataTypes.ENUM('tournament', 'training', 'camp', 'social'),
      defaultValue: 'training'
    },
    isPublic: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    },
    image: {
      type: DataTypes.STRING(500),
      trim: true
    },
    maxParticipants: {
      type: DataTypes.INTEGER,
      validate: { min: 1 }
    },
    registeredCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    ageGroups: {
      type: DataTypes.ARRAY(DataTypes.STRING(15)),
      validate: { len: [1, 7] }
    }
  }, {
    tableName: 'events',
    timestamps: true,
    indexes: [
      { fields: ['date'] },
      { fields: ['is_public'] },
      { fields: ['type'] }
    ],
    instanceMethods: {
      isUpcoming() {
        return this.date >= new Date();
      },
      hasAvailability() {
        return this.maxParticipants ? this.registeredCount < this.maxParticipants : true;
      }
    }
  });

  return Event;
};