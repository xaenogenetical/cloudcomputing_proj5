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

router.get("/categories", async (req, res) => {
	try {
		const [rows] = await db.query("SELECT * FROM categories");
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

router.get("/categories/:categoryId/listings", async (req, res) => {
	const categoryId = req.params.categoryId;

	try {
		const [listings] = await db.query(
			`SELECT id, title, price, city, description, category_id
             FROM listings
             WHERE category_id = ?`,
			[categoryId],
		);

		res.json(listings);
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: "Server error" });
	}
});

router.get("/listings/:id", async (req, res) => {
	const listingId = req.params.id;

	try {
		const [listings] = await db.query("SELECT * FROM listings WHERE id = ?", [
			listingId,
		]);

		if (listings.length === 0) {
			return res.status(404).json({ error: "Not found" });
		}

		const listing = listings[0];

		const [attrs] = await db.query(
			`SELECT a.name, la.value
             FROM listing_attributes la
             JOIN attributes a ON la.attribute_id = a.id
             WHERE la.listing_id = ?`,
			[listingId],
		);

		const attrObj = {};
		attrs.forEach((attr) => {
			attrObj[attr.name] = attr.value;
		});

		res.json({
			...listing,
			attributes: attrObj,
		});
	} catch (err) {
		console.error(err);
		res.status(500).json({ error: "Server error" });
	}
});

module.exports = router;
