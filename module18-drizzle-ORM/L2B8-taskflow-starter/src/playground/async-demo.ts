const cook = (food: string, done: (meal: string) => void) => {
	setTimeout(() => {
		done(`Cooked ${food}`);
	}, 1000);
};

// cook("rice", (rice) => {
// 	console.log(rice);
// 	cook("chicken", (chicken) => {
// 		console.log(chicken);
// 		cook("daal", (daal) => {
// 			console.log(daal);
// 			console.log("Lunch is ready");
// 		});
// 	});
// });

const cookAsync = async (food: string): Promise<string> => {
	return new Promise((resolve, reject) => {
		setTimeout(() => {
			if (food === "") {
				reject(new Error("Food is not given"));
				return;
			}

			resolve(`Cooked ${food}`);
		}, 2000);
	});
};

// cookAsync("Rice")
// 	.then((riceRes) => {
// 		console.log(riceRes);
// 		return cookAsync("Chicken");
// 	})
// 	.then((chickenres) => {
// 		console.log(chickenres);
// 	})
// 	.catch((error) => console.log("Error occur, details", error));

// cookAsync("")
// 	.then((res) => console.log(res))
// 	.catch((err) => console.log(err));

// using async await
console.log("async await start here");
const makeLunch = async () => {
	try {
		const rice = await cookAsync("rice");
		console.log(rice);

		const chicken = await cookAsync("Chicken");
		console.log(chicken);

		const nothing = await cookAsync("");
		console.log(nothing);
	} catch (error) {
		console.error(error);
	}
};

// makeLunch();

const makeTogether = async () => {
	const [rice, dal] = await Promise.all([cookAsync("rice"), cookAsync("dal")]);

	console.log(rice, dal);
};

makeTogether();
