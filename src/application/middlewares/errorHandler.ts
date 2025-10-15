import { Request, Response, NextFunction } from 'express';
import { createChildLogger } from '../../infrastructure/configurations/logger.js';

const errorLogger = createChildLogger('ErrorHandler');

export function errorHandler(err: any, _req: Request, res: Response, _next: NextFunction) {
	const status = err?.status || 400;
	const message = err?.message || 'Unexpected error';
	
	errorLogger.error('Request error', { 
		status, 
		message, 
		stack: err?.stack,
		url: _req.url,
		method: _req.method 
	});
	
	res.status(status).json({ message });
}
