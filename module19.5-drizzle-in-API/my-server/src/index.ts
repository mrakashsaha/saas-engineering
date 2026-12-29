import { db } from "./db";

const main = async () => {
	try {
		const result = await db.execute<{ now: Date }>("select now()");
		console.log(result.rows);
		console.log("DB connected successfully");
	} catch (error) {
		console.log("Failed", error);
		process.exitCode = 1;
	} finally {
		await db.$client.end();
	}
};

main();
