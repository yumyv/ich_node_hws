import 'dotenv/config';
import express from 'express';
import userRoutes from './routes/users.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());
app.use(userRoutes);

app.use((error, req, res, next) => {
  if (error.status === 400) {
    return res.status(400).json({ message: 'Invalid JSON' });
  }

  res.status(500).json({ message: 'Server error' });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`Server is running on http://127.0.0.1:${PORT}`);
});
