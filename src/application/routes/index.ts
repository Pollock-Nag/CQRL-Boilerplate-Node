import { Router } from 'express';
import { UserMongoRepository } from '../../infrastructure/repositories/UserMongoRepository.js';

import { CreateUserHandler } from '../commands/create-user/CreateUserHandler.js';
import { GetUserHandler } from '../queries/get-user/GetUserHandler.js';
import { UserController } from '../controllers/UserController.js';

export function buildRouter(): Router {
	const router = Router();

	// Repositories
	const userRepo = new UserMongoRepository();


	// Handlers
	const createUserHandler = new CreateUserHandler(userRepo);
	const getUserHandler = new GetUserHandler(userRepo);

	// Controllers
	const userController = new UserController();

	// APIs
	router.post('/users', userController.create.bind(userController));

	return router;
}
