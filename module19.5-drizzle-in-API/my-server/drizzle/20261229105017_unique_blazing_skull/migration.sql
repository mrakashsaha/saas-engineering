CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(50) NOT NULL,
	"age" integer NOT NULL,
	"email" varchar(100) NOT NULL UNIQUE,
	"phone" varchar(20) UNIQUE
);
