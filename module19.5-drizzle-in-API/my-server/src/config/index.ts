import "dotenv/config";

const db_URL = process.env.DB_URL;

if (!db_URL) {
	throw new Error("Cannot fetch DB_URL from .env");
}

export const envValues = {
	port: Number(process.env.PORT),
	db_URL,
};
