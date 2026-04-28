const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const publicRoutes = require("./routes/publicData");
const listings = require("./routes/listings");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/public", publicRoutes);
app.use("/listings", listings);

module.exports = app;
