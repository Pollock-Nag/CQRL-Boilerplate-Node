import { BaseDTO } from './BaseDTO.js';

export class ErrorResponseDTO extends BaseDTO {
	constructor(
		public readonly success: false,
		public readonly message: string,
		public readonly errors?: Array<{ field: string; message: string }>,
		public readonly statusCode: number = 400
	) {
		super();
	}

	static validationError(message: string, errors: Array<{ field: string; message: string }>): ErrorResponseDTO {
		return new ErrorResponseDTO(false, message, errors, 400);
	}

	static notFound(message: string = 'Resource not found'): ErrorResponseDTO {
		return new ErrorResponseDTO(false, message, undefined, 404);
	}

	static unauthorized(message: string = 'Unauthorized'): ErrorResponseDTO {
		return new ErrorResponseDTO(false, message, undefined, 401);
	}

	static forbidden(message: string = 'Forbidden'): ErrorResponseDTO {
		return new ErrorResponseDTO(false, message, undefined, 403);
	}

	static internalError(message: string = 'Internal server error'): ErrorResponseDTO {
		return new ErrorResponseDTO(false, message, undefined, 500);
	}

	validate(): boolean {
		return !this.success && this.message.length > 0;
	}

	toJSON(): Record<string, any> {
		return {
			success: this.success,
			message: this.message,
			errors: this.errors,
			statusCode: this.statusCode
		};
	}
}
