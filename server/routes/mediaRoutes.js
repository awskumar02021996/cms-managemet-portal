const express = require("express");
const router = express.Router();
const multer = require("multer");
const { uploadMedia } = require("../controllers/mediaController");
const { authenticate, authorizeRoles } = require("../middleware/authMiddleware");
const path = require("path");
const fs = require("fs");

const uploadDir = path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.post("/upload", authenticate, authorizeRoles("admin", "author"), upload.single("file"), uploadMedia);

module.exports = router;
