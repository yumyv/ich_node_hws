require('dotenv').config({ quiet: true });
const { Sequelize } = require('sequelize');
const { development } = require('./config.json');

const sequelize = new Sequelize({
  ...development,
  database: process.env.DB_NAME || development.database,
  username: process.env.DB_USER || development.username,
  password: process.env.DB_PASSWORD ?? development.password,
  host: process.env.DB_HOST || development.host,
  port: Number(process.env.DB_PORT || development.port),
  logging: false,
});

module.exports = sequelize;
