import { resolveMySqlTypeAlias } from "drizzle-orm/mysql-core";
import { z } from "zod";
import { createUserSchema } from "../modules/user/user.validation";

const nameSchema = z.string().trim().min(1).max(255);

const goodResult = nameSchema.safeParse(" Akash Kumar Saha   ");
const badResult = nameSchema.safeParse("     ");

console.log(goodResult.data);

console.log(badResult.error?.issues[0]?.message);

console.log("Still running");

const result = createUserSchema.safeParse({
	name: "Akash Kumar Saha",
	age: -2,
	email: "AKASHGMAIL.COM",
	address: "North Badda",
});

if (!result.success) {
	console.log(z.flattenError(result.error));
}
