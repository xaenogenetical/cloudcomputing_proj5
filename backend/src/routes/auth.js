const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const api = require("../utils/apiClient");

function createToken(user) {
	return jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" });
}

// Register

router.post("/register", async (req, res) => {
	try {
		const { email, pass } = req.body;

		const hashedPass = await bcrypt.hash(pass, 10);
		// FIXME: update when andrew finishes API
		const dbApiRes = await api.post("/users", {
			email,
			password: hashedPass,
		});

		res.json({ success: true, user: dbApiRes.data });
	} catch (err) {
		res.status(400).json({ success: false, error: "Registration failed" });
		console.log(err);
	}
});

// Login

router.post("/login", async (req, res) => {
	try {
		const { email, pass } = req.body;
		const loginStatus = await api.get(`/users/email/${email}`);
		const user = loginStatus.data;

		const match = await bcrypt.compare(pass, user.password);
		if (!match)
			return res
				.status(401)
				.json({ success: false, error: "Invalid credentials." });
		const authToken = createToken(user);
		res.json({ success: true, token: authToken });
	} catch (err) {
		res.status(400).json({ success: false, error: "Error logging in." });
		console.log(err);
	}
});

module.exports(router);
