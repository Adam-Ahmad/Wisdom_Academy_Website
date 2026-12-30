const fs = require('fs');
const path = require('path');
require('dotenv').config();
const { sequelize } = require('../config/db');

async function runMigrations() {
  try {
    // Create migrations table if not exists
    await sequelize.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP DEFAULT NOW()
      )
    `);

    const migrationsDir = path.join(__dirname);
    const migrationFiles = fs.readdirSync(migrationsDir)
      .filter(f => f.endsWith('.js') && f !== 'run.js')
      .sort();

    const [executed] = await sequelize.query('SELECT name FROM migrations');
    const executedNames = new Set(executed.map(m => m.name));

    for (const file of migrationFiles) {
      if (executedNames.has(file)) {
        console.log(`Skipping ${file} - already executed`);
        continue;
      }

      console.log(`Running migration: ${file}`);
      const migration = require(path.join(migrationsDir, file));
      
      await migration.up(sequelize.getQueryInterface(), sequelize.Sequelize);
      await sequelize.query('INSERT INTO migrations (name) VALUES (?)', { 
        replacements: [file] 
      });
      
      console.log(`Completed: ${file}`);
    }

    console.log('All migrations completed successfully');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
}

runMigrations();