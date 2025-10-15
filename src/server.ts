import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { buildRouter } from './application/routes/index.js';
import { errorHandler } from './application/middlewares/errorHandler.js';
import { getDb } from './infrastructure/configurations/mongodb.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());


// Health check
app.get('/health', (_req, res) => {
	res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api', buildRouter());

// Error handling
app.use(errorHandler);

const port = Number(process.env.PORT || 3000);

async function start() {
	try {
		console.log('Starting server...');
		await getDb();
		console.log('MongoDB connected successfully');

		app.listen(port, () => {
			console.log(`Server running on http://localhost:${port}`);
			console.log(`Swagger docs available at http://localhost:${port}/api-docs`);
		});
	} catch (err: unknown) {
		const errorMessage = err instanceof Error ? err.message : 'Unknown error';
	}
}


start().catch((err: unknown) => {
	const errorMessage = err instanceof Error ? err.message : 'Unknown error';
});
