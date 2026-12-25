import { integer, pgTable, timestamp, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 100 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 255 }).unique().notNull(),
	phone: varchar({ length: 20 }).unique(),
	createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
