require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/config/db');

const PORT = process.env.PORT || 5000;

sequelize.authenticate()
  .then(() => {
    console.log('PostgreSQL connected successfully');
    return sequelize.sync({ alter: true });
  })
  .then(() => {
    console.log('Database models synced');
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection error:', err.message);
    process.exit(1);
  });

module.exports = app;
