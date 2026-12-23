import { app } from "./app";
import { env } from "./config/env";

const bootstartp = async () => {
	app.listen(env.PORT, (err) => {
		if (err) {
			console.error("Failed to start server, details: ", err);
		}

		console.log(`Server is listening on port`, env.PORT);
	});
};

bootstartp();
