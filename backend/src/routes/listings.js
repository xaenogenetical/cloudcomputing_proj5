const express = require("express");
const router = express.Router();
const db = require("../db/connection");
const auth = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
	const { title, price, description, city, phone, category_id, attributes } =
		req.body;
	if (
		!title ||
		!price ||
		!description ||
		!city ||
		!phone ||
		!category_id ||
		!attributes
	) {
		return res.status(400).json({ error: "Missing required fields" });
	}

	if (!Array.isArray(attributes)) {
		return res.status(400).json({ error: "Attributes must be an array" });
	}

	const conn = await db.getConnection();

	try {
		await conn.beginTransaction();

		// 1. Get required attributes
		const [requiredRows] = await conn.query(
			`SELECT attribute_id 
       FROM category_attributes 
       WHERE category_id = ? AND is_required = TRUE`,
			[category_id],
		);

		const requiredIds = requiredRows.map((r) => r.attribute_id);
		const providedIds = attributes.map((a) => a.attribute_id);

		// 2. Validate required attributes
		const missing = requiredIds.filter((id) => !providedIds.includes(id));
		if (missing.length > 0) {
			await conn.rollback();
			return res.status(400).json({
				error: "Missing required attributes",
				missing,
			});
		}

		// 3. Insert listing
		const [result] = await conn.query(
			`INSERT INTO listings 
       (title, price, description, city, phone, category_id, user_id)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
			[title, price, description, city, phone, category_id, req.user.id],
		);

		const listingId = result.insertId;

		// 4. Insert attributes
		for (const attr of attributes) {
			await conn.query(
				`INSERT INTO listing_attributes
         (listing_id, attribute_id, value)
         VALUES (?, ?, ?)`,
				[listingId, attr.attribute_id, attr.value],
			);
		}

		await conn.commit();

		res.json({ id: listingId });
	} catch (err) {
		await conn.rollback();
		console.error(err);
		res.status(500).json({ error: "Server error" });
	} finally {
		conn.release();
	}
});

// GET listing
router.get("/:id", async (req, res) => {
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
			`SELECT 
                a.name, la.value
            FROM 
                listing_attributes la
            JOIN 
                attributes a 
            ON 
                la.attribute_id = a.id
            WHERE 
                la.listing_id = ?`,
			[listingId],
		);

		const attrObj = {};
		attrs.forEach((a) => {
			attrObj[a.name] = a.value;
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

router.get("/category/:categoryId", async (req, res) => {
	const categoryId = req.params.categoryId;

	try {
		const [rows] = await db.query(
			`SELECT * FROM listings WHERE category_id = ?`,
			[categoryId],
		);
		for (let listing of rows) {
			const [attrs] = await db.query(
				`
                SELECT a.name, la.value 
                FROM listing_attributes la 
                JOIN attributes a 
                ON la.attribute_id = a.id 
                WHERE la.listing_id = ?`,
				[listing.id],
			);

			const attrObj = {};
			attrs.forEach((attr) => {
				attrObj[attr.name] = attr.value;
			});

			listing.attributes = attrObj;
		}
		res.json(rows);
	} catch (err) {
		console.log(err);
		return res.status(500).json({ error: "Server error" });
	}
});

router.get("/", async (req, res) => {
	try {
		const [rows] = await db.query(`
            SELECT * FROM listings
            `);
		for (let listing of rows) {
			const [attrs] = await db.query(
				`
                SELECT a.name, la.value 
                FROM listing_attributes la 
                JOIN attributes a 
                ON la.attribute_id = a.id 
                WHERE la.listing_id = ?`,
				[listing.id],
			);

			const attrObj = {};
			attrs.forEach((attr) => {
				attrObj[attr.name] = attr.value;
			});

			listing.attributes = attrObj;
		}
		res.json(rows);
	} catch (err) {
		console.log(err);
		return res.status(500).json({ error: "Server error" });
	}
});

module.exports = router;
