import type { UserRepository } from '../../core/repositories/UserRepository.js';
import type { UserEntity } from '../../core/domain/entities/User.js';
import mongoose, { Schema, Document } from 'mongoose';
import { UserMapper, type UserDoc } from '../mappers/UserMapper.js';

interface IUserDocument extends Document {
	_id: string;
	name: string;
	email: string;
	passwordHash: string;
	createdAt: Date;
}

const UserSchema = new Schema<IUserDocument>({
	_id: { type: String, required: true },
	name: { type: String, required: true },
	email: { type: String, required: true, unique: true },
	passwordHash: { type: String, required: true },
	createdAt: { type: Date, required: true },
});

const UserModel = mongoose.model<IUserDocument>('User', UserSchema);

export class UserMongoRepository implements UserRepository {
	async create(user: UserEntity): Promise<void> {
		const doc = UserMapper.toDoc(user);
		await UserModel.create(doc);
	}

}
