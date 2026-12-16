import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Category from '../models/Category.js';

export const createProduct = async (req, res) => {
  const { name, price, category } = req.body || {};

  if (typeof name !== 'string' || !name.trim() || !Number.isFinite(price) || price < 0) {
    return res.status(400).json({ error: 'Invalid product name or price' });
  }

  if (!mongoose.isObjectIdOrHexString(category)) {
    return res.status(400).json({ error: 'Invalid category ID' });
  }

  const existingCategory = await Category.findById(category);

  if (!existingCategory) {
    return res.status(404).json({ error: 'Category not found' });
  }

  const product = await Product.create({ name, price, category });
  res.status(201).json(product);
};

export const getProducts = async (req, res) => {
  const products = await Product.find().populate('category');
  res.json(products);
};
