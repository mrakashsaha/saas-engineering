import type { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";
import type { CreaterUserInputType } from "./user.validation";

export const getAllUsers = () => {
	return userRepository.findAll();
};

export const getUserById = (id: number) => {
	return userRepository.findById(id);
};

export const getUserByEmail = (email: string) => {
	return userRepository.findByEmail(email);
};

export const createNewUser = async (payload: CreaterUserInputType) => {
	const existing = await userRepository.findByEmail(payload.email);
	if (existing) {
		return { ok: false as const, error: "Email alreay in use" };
	}
	const user = await userRepository.createUser(payload);
	return { ok: true as const, data: user };
};

export const updateUser = async (id: number, payload: Partial<NewUser>) => {
	const exisiting = await userRepository.findById(id);

	if (!exisiting) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		};
	}

	if (payload.email !== undefined) {
		// meaning users want to change his/her email address

		const emailOwner = await userRepository.findByEmail(payload.email);

		if (emailOwner && emailOwner.id !== id) {
			return {
				ok: false as const,
				reason: "EMAIL_TAKEN" as const,
				error: "Email already in use",
			};
		}
	}

	const updated = await userRepository.updateUser(id, payload);

	if (!updated) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		};
	}

	return { ok: true as const, data: updated };
};

export const deleteUser = (id: number) => {
	return userRepository.deleteUser(id);
};
