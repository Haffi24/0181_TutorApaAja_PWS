require('dotenv').config();
const pg = require('pg');
const { Sequelize } = require('sequelize');

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL belum diset di environment variable / .env');
}

const isProduction = process.env.NODE_ENV === 'production';

function createSequelizeFromUrl(rawUrl) {
  const parsed = new URL(rawUrl);
  parsed.searchParams.delete('sslmode');

  return new Sequelize(parsed.toString(), {
    dialect: 'postgres',
    dialectModule: pg,
    logging: false,
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false
      }
    },
    pool: {
      max: isProduction ? 2 : 10,
      min: 0,
      idle: 10000
    }
  });
}

const sequelize = createSequelizeFromUrl(process.env.DATABASE_URL);

module.exports = sequelize;