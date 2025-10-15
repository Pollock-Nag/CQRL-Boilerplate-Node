import type { UserRepository } from '../../../core/repositories/UserRepository.js';
import type { CreateUserCommand } from './CreateUserCommand.js';

export class CreateUserHandler {
	constructor(
		private readonly userRepository: UserRepository
	) {}

	async execute(cmd: CreateUserCommand & { roles?: string[] }): Promise<{ id: string }> {
		return null as any;
	}
}
