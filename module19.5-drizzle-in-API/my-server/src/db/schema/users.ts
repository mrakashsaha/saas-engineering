import { integer, pgTable, varchar } from "drizzle-orm/pg-core";

export const usersTable = pgTable("users", {
	id: integer().primaryKey().generatedAlwaysAsIdentity(),
	name: varchar({ length: 50 }).notNull(),
	age: integer().notNull(),
	email: varchar({ length: 100 }).unique().notNull(),
	phone: varchar({ length: 20 }).unique(),
});

export type NewUser = typeof usersTable.$inferInsert;
