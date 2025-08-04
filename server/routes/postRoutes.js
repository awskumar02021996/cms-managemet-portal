// router.post("/", authenticate, authorizeRoles("admin", "author"), async (req, res) => {
//   res.json({ message: "Post created by admin or author" });
// });


const express = require("express");
const router = express.Router();
const {
  getPosts,
  addPost,
  editPost,
  removePost
} = require("../controllers/postController");
const {
  authenticate,
  authorizeRoles
} = require("../middleware/authMiddleware");

router.get("/", authenticate, authorizeRoles("admin", "author"), getPosts);
router.post("/", authenticate, authorizeRoles("admin", "author"), addPost);
router.put("/:id", authenticate, authorizeRoles("admin", "author"), editPost);
router.delete("/:id", authenticate, authorizeRoles("admin", "author"), removePost);

module.exports = router;
