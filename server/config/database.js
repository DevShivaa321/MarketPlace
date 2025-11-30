const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false
    }
  },
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000
  },
  logging: false
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ PostgreSQL Connected Successfully');
    await sequelize.sync({ alter: true });
    console.log('✅ Database Tables Synced');
  } catch (error) {
    console.error('❌ Database Connection Error:', error.message);
    console.error('Please check your DATABASE_URL in .env file');
    process.exit(1);
  }
};

module.exports = { sequelize, connectDB };