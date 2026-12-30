require('dotenv').config();
const { Sequelize } = require('sequelize');

const { DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD } = process.env;

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'postgres',
  logging: process.env.NODE_ENV === 'development' ? console.log : false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  define: {
    underscored: true,
    timestamps: true
  }
});

// Import models
const Registration = require('../models/Registration')(sequelize);
const News = require('../models/News')(sequelize);
const Event = require('../models/Event')(sequelize);

module.exports = {
  sequelize,
  Registration,
  News,
  Event
};