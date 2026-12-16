import express from 'express';
import sequelize from './config/db.js';
import Book from './models/book.js';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

const validateBook = (req, res, next) => {
  const { title, author, year } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim() || title.trim().length > 255 ||
      typeof author !== 'string' || !author.trim() || author.trim().length > 255 ||
      !Number.isInteger(year) || year < 1 || year > 9999) {
    return res.status(400).json({ error: 'Provide a title, an author and a year from 1 to 9999' });
  }

  req.book = { title: title.trim(), author: author.trim(), year };
  next();
};

app.param('id', (req, res, next, id) => {
  if (!/^[1-9]\d*$/.test(id) || Number(id) > 2147483647) {
    return res.status(400).json({ error: 'Invalid book ID' });
  }
  next();
});

app.get('/books', async (req, res) => {
  const books = await Book.findAll({ order: [['id', 'ASC']] });
  res.json(books);
});

app.post('/books', validateBook, async (req, res) => {
  const book = await Book.create(req.book);
  res.status(201).json(book);
});

app.put('/books/:id', validateBook, async (req, res) => {
  const { id } = req.params;
  await Book.update(req.book, { where: { id } });
  const book = await Book.findByPk(id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.json(book);
});

app.delete('/books/:id', async (req, res) => {
  const deleted = await Book.destroy({ where: { id: req.params.id } });

  if (!deleted) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.status(204).end();
});

app.use((error, req, res, next) => {
  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON' });
  }
  console.error(error.message);
  res.status(500).json({ error: 'Internal server error' });
});

const start = async () => {
  try {
    await sequelize.authenticate();
    app.listen(PORT, '127.0.0.1', () => {
      console.log(`Server is running on http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error.message);
    await sequelize.close();
    process.exitCode = 1;
  }
};

start();
