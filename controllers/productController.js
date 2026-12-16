import { ObjectId } from 'mongodb';
import { db } from '../db/index.js';

const products = db.collection('products');

const isValidProduct = (data) => {
  const { name, price, description } = data || {};

  return (
    typeof name === 'string' &&
    name.trim().length > 0 &&
    Number.isFinite(price) &&
    price >= 0 &&
    typeof description === 'string' &&
    description.trim().length > 0
  );
};

export const createProduct = async (req, res) => {
  if (!isValidProduct(req.body)) {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  try {
    const { name, price, description } = req.body;
    const product = { name: name.trim(), price, description: description.trim() };

    const result = await products.insertOne(product);
    res.status(201).json({ ...product, _id: result.insertedId });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to create product' });
  }
};

export const getProducts = async (req, res) => {
  try {
    const items = await products.find().toArray();
    res.json(items);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to get products' });
  }
};

export const getProductById = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  try {
    const product = await products.findOne({ _id: new ObjectId(id) });

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to get product' });
  }
};

export const updateProduct = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  if (!isValidProduct(req.body)) {
    return res.status(400).json({ error: 'Invalid product data' });
  }

  try {
    const { name, price, description } = req.body;
    const product = await products.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: { name: name.trim(), price, description: description.trim() } },
      { returnDocument: 'after' }
    );

    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to update product' });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid product ID' });
  }

  try {
    const result = await products.deleteOne({ _id: new ObjectId(id) });

    if (!result.deletedCount) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: 'Product deleted' });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ error: 'Failed to delete product' });
  }
};
