import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import { createCategory } from './controllers/categoryController.js';
import { createProduct, getProducts } from './controllers/productController.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.post('/categories', createCategory);
app.post('/products', createProduct);
app.get('/products', getProducts);

app.use((error, req, res, next) => {
  if (error.status === 400) {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  console.error(error.message);
  res.status(500).json({ error: 'Server error' });
});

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
