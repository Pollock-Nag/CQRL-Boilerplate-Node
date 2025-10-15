import type { UserRepository } from '../../../core/repositories/UserRepository.js';
import type { GetUserQuery } from './GetUserQuery.js';

export class GetUserHandler {
	constructor(private readonly userRepository: UserRepository) {}

	async execute(query: GetUserQuery): Promise<{
		id: string;
		name: string;
		email: string;
		createdAt: string;
	} | null> {
		return null as any;
	}
}
