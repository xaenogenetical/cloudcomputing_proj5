const express = require("express");
const router = express.Router();
const db = require("../db/connection");

router.get("/sections", async (req, res) => {
	try {
		const [rows] = await db.query("SELECT * FROM sections");
		res.json(rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: "Server error" });
	}
});

router.get("/sections/:sectionId/categories", async (req, res) => {
	const sectionId = req.params.sectionId;

	try {
		const [rows] = await db.query(
			"SELECT * FROM categories WHERE section_id = ?",
			[sectionId],
		);

		res.json(rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: "Server error" });
	}
});

router.get("/categories", async (req, res) => {
	try {
		const [rows] = await db.query("SELECT * FROM categories");
		res.json(rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: "Server error" });
	}
});

router.get("/categories/:id/attributes", async (req, res) => {
	const categoryId = req.params.id;

	try {
		const [rows] = await db.query(
			`SELECT 
                a.id, 
                a.name, 
                ca.is_required
             FROM category_attributes ca
             JOIN attributes a ON ca.attribute_id = a.id
             WHERE ca.category_id = ?`,
			[categoryId],
		);

		res.json(rows);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: "Server error" });
	}
});

module.exports = router;
