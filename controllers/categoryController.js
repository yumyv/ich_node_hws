import Category from '../models/Category.js';

export const createCategory = async (req, res) => {
  const { name } = req.body || {};

  if (typeof name !== 'string' || !name.trim()) {
    return res.status(400).json({ error: 'Category name is required' });
  }

  const category = await Category.create({ name });
  res.status(201).json(category);
};
