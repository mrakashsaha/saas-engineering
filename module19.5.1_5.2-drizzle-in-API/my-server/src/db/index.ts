import { drizzle } from "drizzle-orm/node-postgres";
import { envValues } from "../config/index";

export const db = drizzle({
	connection: { connectionString: envValues.db_URL },
	logger: true,
});
