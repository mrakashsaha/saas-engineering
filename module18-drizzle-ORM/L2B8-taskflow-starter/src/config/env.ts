import "dotenv/config";

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
	throw new Error("Database URL cannot be loaded from .env");
}

export const env = {
	PORT: Number(process.env.PORT ?? 9000),
	DATABASE_URL,
};
