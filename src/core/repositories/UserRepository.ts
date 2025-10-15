import type { UserEntity } from '../domain/entities/User.js';

export interface UserRepository {
	create(user: UserEntity): Promise<void>;
}
