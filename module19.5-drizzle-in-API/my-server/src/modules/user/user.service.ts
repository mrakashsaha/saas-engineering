import type { NewUser } from "../../db/schema/users";
import * as userRepository from "./user.repository";

export const getAllUsers = () => {
	return userRepository.findAll();
};

export const getUserById = (id: number) => {
	return userRepository.findById(id);
};

export const getUserByEmail = (email: string) => {
	return userRepository.findByEmail(email);
};

export const createNewUser = async (payload: NewUser) => {
	const existing = await userRepository.findByEmail(payload.email);
	if (existing) {
		return { ok: false as const, error: "Email alreay in use" };
	}
	const user = await userRepository.createUser(payload);
	return { ok: true as const, data: user };
};
