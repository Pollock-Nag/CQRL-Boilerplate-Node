import { UserEntity } from '../../core/domain/entities/User.js';
import { Email } from '../../core/domain/value-objects/Email.js';

export interface UserDoc {
	_id: string;
	name: string;
	email: string;
	passwordHash: string;
	createdAt: Date;
}

export const UserMapper = {
	toDoc(entity: UserEntity): UserDoc {
		return {
			_id: entity.id,
			name: entity.name,
			email: entity.email.toString(),
			passwordHash: entity.passwordHash,
			createdAt: entity.createdAt,
		};
	},
	toEntity(doc: UserDoc): UserEntity {
		return new UserEntity({
			id: doc._id,
			name: doc.name,
			email: Email.create(doc.email),
			passwordHash: doc.passwordHash,
			createdAt: new Date(doc.createdAt),
		});
	},
};
