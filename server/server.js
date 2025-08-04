const express = require("express");
const cors = require("cors");
const path = require("path");

require("dotenv").config();

const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const pageRoutes = require("./routes/pageRoutes");
const mediaRoutes = require("./routes/mediaRoutes");

const { connectDB } = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/posts", postRoutes);

app.use("/api/pages", pageRoutes);

app.use("/api/media", mediaRoutes);


const PORT = process.env.PORT || 7790;
connectDB();
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
