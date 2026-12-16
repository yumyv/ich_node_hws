import 'dotenv/config';
import { MongoClient } from 'mongodb';

const client = new MongoClient(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000,
});

export const db = client.db();

export const connectDB = async () => {
  await client.connect();
  await db.command({ ping: 1 });
  console.log('MongoDB connected');
};
