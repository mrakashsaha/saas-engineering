import cookieParser from "cookie-parser";
import cors from "cors";
import express, { type Request, type Response } from "express";

export const app = express();

const corsOption = {
	origin: ["http://localhost:3000"],
	optionSuccessSatus: 200,
};

app.use(cors(corsOption));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "This is route route",
		author: "mrakashsaha",
	});
});
