import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import './models/Publisher.js';
import './models/Magazine.js';
import './models/Tag.js';
import './models/Article.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

const start = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected');

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exitCode = 1;
  }
};

start();
