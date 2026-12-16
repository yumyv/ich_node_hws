import 'dotenv/config';
import express from 'express';
import { sequelize } from './db/connection.js';
import userRouter from './routes/users.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(userRouter);

app.use((error, req, res, next) => {
  if (error.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).send('Email or username already registered');
  }

  if (error.name === 'SequelizeValidationError' || error.status === 400) {
    return res.status(400).send('Invalid data');
  }

  console.error(error.message);
  res.status(500).send('Server error');
});

const start = async () => {
  try {
    await sequelize.authenticate();
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`Server is running on http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exitCode = 1;
  }
};

start();
