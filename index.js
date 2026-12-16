import express from 'express';
import { QueryTypes } from 'sequelize';
import sequelize from './db.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const APP_NAME = process.env.APP_NAME || 'App';

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Hello, World!');
});

app.post('/', (req, res) => {
  const { name } = req.body ?? {};

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ message: 'Name is required' });
  }

  res.json({ message: `Hello, ${name.trim()}!` });
});

app.get('/products', async (req, res) => {
  const products = await sequelize.query(
    'SELECT id, name, price FROM products ORDER BY id',
    { type: QueryTypes.SELECT }
  );

  res.json(products);
});

app.post('/products', async (req, res) => {
  const { name, price } = req.body ?? {};

  if (typeof name !== 'string' || !name.trim() || name.trim().length > 255) {
    return res.status(400).json({ message: 'Name must contain 1 to 255 characters' });
  }

  if (!Number.isFinite(price) || !/^\d{1,8}(\.\d{1,2})?$/.test(String(price))) {
    return res.status(400).json({ message: 'Price must be 0 to 99999999.99 with at most 2 decimal places' });
  }

  const [id] = await sequelize.query(
    'INSERT INTO products (name, price) VALUES ($1, $2)',
    { bind: [name.trim(), price], type: QueryTypes.INSERT }
  );

  res.status(201).json({ id, name: name.trim(), price });
});

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'Invalid JSON' });
  }

  console.error(error.message);
  res.status(500).json({ message: 'Internal Server Error' });
});

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected');
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`${APP_NAME} is running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error.message);
    process.exitCode = 1;
    await sequelize.close();
  }
};

start();
