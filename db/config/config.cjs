require('dotenv/config');

module.exports = {
  development: {
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    dialect: process.env.DB_DIALECT,
    dialectOptions: { allowPublicKeyRetrieval: process.env.DB_HOST === '127.0.0.1' },
    logging: false,
  },
};
