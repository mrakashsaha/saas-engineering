import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import { db } from "./db";
import { usersTable } from "./db/schema/users";

export const app: Application = express();

app.get("/", async (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is route route",
		author: "my-server",
	});
});

app.get("/api/users", async (_req: Request, res: Response) => {
	const users = await db.select().from(usersTable);
	res.status(200).json({
		sucess: true,
		message: "Users retrived successfully",
		data: users,
	});
});
