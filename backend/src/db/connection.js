// db/connection.js
const mysql = require("mysql2/promise");

const pool = mysql.createPool({
	host: "34.68.176.170",
	port: 3306,
	user: "proj5",
	password: process.env.DB_PASSWORD,
	database: "adsite",
	waitForConnections: true,
	connectionLimit: 10,
});

module.exports = pool;
