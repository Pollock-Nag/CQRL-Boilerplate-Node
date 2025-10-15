import { Email } from '../value-objects/Email.js';

export interface UserProps {
	id: string;
	name: string;
	email: Email;
	passwordHash: string;
	createdAt: Date;
}

export class UserEntity {
	public readonly id: string;
	public readonly name: string;
	public readonly email: Email;
	public readonly passwordHash: string;
	public readonly createdAt: Date;

	constructor(props: UserProps) {
		this.id = props.id;
		this.name = props.name;
		this.email = props.email;
		this.passwordHash = props.passwordHash;
		this.createdAt = props.createdAt;
	}
}
