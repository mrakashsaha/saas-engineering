import { eq } from "drizzle-orm";
import { getSingleStoreColumnBuilders } from "drizzle-orm/singlestore-core/columns/all";
import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import { db } from "./db";
import { usersTable } from "./db/schema/users";

export const app: Application = express();

app.use(express.json());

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

app.post("/api/users", async (req: Request, res: Response) => {
	console.log(req.body);
	const [user] = await db.insert(usersTable).values(req.body).returning();
	res
		.status(201)
		.json({ success: true, message: "User crated successfully", data: user });
});

app.get("/api/users/:id", async (req, res) => {
	const id = Number(req.params.id);

	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.id, id));

	if (!user) {
		res.status(404).json({ success: false, message: "User not found" });
		return;
	}

	res
		.status(200)
		.json({ success: true, message: "User retrived successfully", data: user });
});
