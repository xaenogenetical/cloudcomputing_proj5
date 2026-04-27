require("dotenv").config();
const app = require("./app");

const PORT = proccess.env.PORT || 5000;

app.listen(PORT, () => {
	console.log(`Server running on ${PORT}`);
});
