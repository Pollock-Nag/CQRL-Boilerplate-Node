import { z } from 'zod';

export abstract class BaseValidator<T> {
	protected abstract schema: z.ZodObject<any>;

	validate(data: unknown): { success: true; data: T } | { success: false; errors: string[] } {
		const result = this.schema.safeParse(data);
		
		if (result.success) {
			return { success: true, data: result.data as T };
		}
		
		const errors = result.error.errors.map((err: any) => err.message);
		return { success: false, errors };
	}

	validatePartial(data: Partial<T>): { success: true; data: Partial<T> } | { success: false; errors: string[] } {
		const result = this.schema.partial().safeParse(data);
		
		if (result.success) {
			return { success: true, data: result.data as Partial<T> };
		}
		
		const errors = result.error.errors.map((err: any) => err.message);
		return { success: false, errors };
	}

	parse(data: unknown): T {
		return this.schema.parse(data) as T;
	}

	parseAsync(data: unknown): Promise<T> {
		return this.schema.parseAsync(data) as Promise<T>;
	}
}
