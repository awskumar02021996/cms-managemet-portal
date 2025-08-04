const express = require("express");
const router = express.Router();
const { getPages, addPage, editPage } = require("../controllers/pageController");
const { authenticate, authorizeRoles } = require("../middleware/authMiddleware");

router.get("/", authenticate, authorizeRoles("admin"), getPages);
router.post("/", authenticate, authorizeRoles("admin"), addPage);
router.put("/:id", authenticate, authorizeRoles("admin"), editPage);

module.exports = router;