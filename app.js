import express from 'express';
import { connectDB } from './db/index.js';
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from './controllers/productController.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.post('/products', createProduct);
app.get('/products', getProducts);
app.get('/products/:id', getProductById);
app.put('/products/:id', updateProduct);
app.delete('/products/:id', deleteProduct);

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }

  console.error(error.message);
  res.status(500).json({ error: 'Internal server error' });
});

const start = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    process.exitCode = 1;
  }
};

start();
