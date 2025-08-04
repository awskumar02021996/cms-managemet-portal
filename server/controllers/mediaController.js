const { saveMedia } = require("../models/MediaModel");
const path = require("path");

exports.uploadMedia = async (req, res) => {
  try {
    const file = req.file;
    if (!file) return res.status(400).json({ error: "No file uploaded" });

    const saved = await saveMedia({
      filename: file.originalname,
      path: file.path,
      mimetype: file.mimetype,
      created_by: req.user.id,
    });

    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: "Failed to upload media" });
  }
};