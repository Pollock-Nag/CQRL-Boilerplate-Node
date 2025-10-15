import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let isConnected = false;

export async function getDb(): Promise<typeof mongoose> {
	if (isConnected) return mongoose;
	
	const uri = process.env.MONGODB_URI;
	const dbName = process.env.MONGODB_DB;
	if (!uri) throw new Error('MONGODB_URI is required');
	
	try {
		await mongoose.connect(uri, {
			maxPoolSize: 10,
			serverSelectionTimeoutMS: 5000,
			socketTimeoutMS: 45000,
			dbName: dbName,
		});
		isConnected = true;
		console.log('MongoDB connected successfully');
		return mongoose;
	} catch (error) {
		console.error('MongoDB connection error:', error);
		throw error;
	}
}

export async function closeDb(): Promise<void> {
	if (isConnected) {
		await mongoose.connection.close();
		isConnected = false;
	}
}
