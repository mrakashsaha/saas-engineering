import { z } from "zod";

export const createUserSchema = z.object({
	name: z
		.string({
			error: "Invalid name, character length must be between 3 to 255",
		})
		.trim()
		.min(3, { error: "Name must be more than 2 character" })
		.max(255, { error: "Name must be less than 256 character" }),
	age: z.int().min(0, { error: "Error, age cannot be a negative number" }),
	email: z
		.email({ error: "Invalid email" })
		.max(255, { error: "Maximum email character is 255" })
		.toLowerCase(),
	phone: z.e164().max(18),
});

export type CreaterUserInputType = z.infer<typeof createUserSchema>;
