import mongoose from 'mongoose';
import { ensureIndexes } from './ensureIndexes.js';

export async function connectDb(uri: string): Promise<void> {
  await mongoose.connect(uri);
  await ensureIndexes();
}

export async function disconnectDb(): Promise<void> {
  await mongoose.disconnect();
}

