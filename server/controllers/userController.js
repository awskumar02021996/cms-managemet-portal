const { deleteUserById } = require("../models/UserModel");

exports.deleteUser = async (req, res) => {
  const userId = req.params.id;
  try {
    const deleted = await deleteUserById(userId);
    if (!deleted) {
      return res.status(404).json({ error: "User not found" });
    }
    res.json({ message: "User deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete user" });
  }
};
