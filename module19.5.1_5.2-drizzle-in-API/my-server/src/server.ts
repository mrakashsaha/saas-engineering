import { app } from "./app";
import { envValues } from "./config";

const myserver = async () => {
	app.listen(envValues.port, (err) => {
		if (err) {
			console.log("Failed to start my-server: ", err);
			process.exit(1);
		}

		console.log("Server is running on port:", envValues.port);
	});
};

myserver();
