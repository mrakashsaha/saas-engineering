import type { Request, Response } from "express";
import { sendResponse } from "../../utils/sendResponse";
import * as userService from "./user.service";

export const createUser = async (req: Request, res: Response) => {
	const result = await userService.createNewUser(req.body);
	if (!result.ok) {
		sendResponse(res, {
			success: false,
			message: result.error,
			statusCode: 409,
		});
		return;
	}

	sendResponse(res, {
		statusCode: 201,
		success: true,
		message: "User created successfully",
		data: result.data,
	});
};

export const getAllUsers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers();

	res.status(200).json({
		success: true,
		message: "All users retrived successfully",
		data: users,
	});
};

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id);

	const user = await userService.getUserById(id);

	if (!user) {
		sendResponse(res, {
			statusCode: 404,
			success: false,
			message: "User not found",
		});
		return;
	}

	sendResponse(res, {
		statusCode: 200,
		success: false,
		message: "User retrived successfully",
		data: user,
	});
};

export const updateUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id);

	const result = await userService.updateUser(id, req.body);

	if (!result.ok) {
		const statusCode = result.reason === "NOT_FOUND" ? 404 : 409;
		res.status(statusCode).json({ success: false, message: result.error });
		return;
	}

	res.status(200).json({
		success: true,
		message: "User info updated sucessfully",
		data: result.data,
	});
};

export const deleteUser = async (req: Request, res: Response) => {
	const id = Number(req.params.id);

	const user = await userService.deleteUser(id);

	if (!user) {
		res.status(404).json({ success: false, message: "User not found" });
		return;
	}

	res
		.status(200)
		.json({ success: true, message: "User deleted successfully", data: user });
};
