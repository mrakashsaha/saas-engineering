import { eq } from "drizzle-orm";
import { client } from "drizzle-orm/postgres/http";
import { db } from "./db/index";
import { usersTable } from "./db/schema/users";

const main = async () => {
	// const result = await db.insert(usersTable).values({
	// 	name: "Akash Kumar Saha",
	// 	age: 20,
	// 	email: "mr.akashsaha2@gmail.com",
	// });
	// console.log(result);

	// await db.$client.end();

	// const [created] = await db
	// 	.insert(usersTable)
	// 	.values({ name: "Priya", age: 36, email: "p222@gmail.com" })
	// 	.returning();
	// console.log("created:", created);

	// await db.$client.end();

	const users = await db.select().from(usersTable);
	console.log("all", users);

	const [srcResult] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, "p222@gmail.com"));

	if (!srcResult) {
		console.log("User not found");
	} else {
		console.log(srcResult.name);
	}

	const [updated] = await db
		.update(usersTable)
		.set({ name: "Akash Bhai" })
		.where(eq(usersTable.email, "mr.akashsaha@gmail.com"))
		.returning();

	console.log(updated);

	await db.delete(usersTable).where(eq(usersTable.email, "p222@gmail.com"));

	await db.$client.end();
};

const dengerous = async () => {
	// we don't use where here,

	await db.update(usersTable).set({ age: 22 });

	// const query = db.select().from(usersTable);
	// console.log(query.toSQL());
	const query = db.select().from(usersTable);
	console.log(query.toSQL());
	await db.$client.end();
};

main();

// dengerous();
