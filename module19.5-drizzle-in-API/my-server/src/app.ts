import express, {
	type Application,
	type Request,
	type Response,
} from "express";
import { userRoutes } from "./modules/user/user.routes";

export const app: Application = express();

app.use(express.json());

app.get("/", async (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is route route",
		author: "my-server",
	});
});

app.use("/api/users", userRoutes);
