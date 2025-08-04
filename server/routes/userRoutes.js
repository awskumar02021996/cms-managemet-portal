const express = require("express");
const router = express.Router();
const { deleteUser } = require("../controllers/userController");
const { authenticate, authorizeRoles } = require("../middleware/authMiddleware");

// Admin-only route to list all users
router.get("/", authenticate, authorizeRoles("admin"), async (req, res) => {
  res.json({ message: "All users data visible to admin only" });
});

// Admin-only route to delete user by ID
router.delete("/:id", authenticate, authorizeRoles("admin"), deleteUser);

module.exports = router;
