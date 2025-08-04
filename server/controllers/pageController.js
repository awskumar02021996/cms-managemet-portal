const { getAllPages, createPage, updatePage } = require("../models/PageModel");

exports.getPages = async (req, res) => {
  try {
    const pages = await getAllPages();
    res.json(pages);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch pages" });
  }
};

exports.addPage = async (req, res) => {
  const { title, slug, content } = req.body;
  try {
    const page = await createPage({ title, slug, content });
    res.status(201).json(page);
  } catch (err) {
    res.status(500).json({ error: "Failed to create page" });
  }
};

exports.editPage = async (req, res) => {
  const pageId = req.params.id;
  const { title, slug, content } = req.body;
  try {
    const updatedPage = await updatePage(pageId, { title, slug, content });
    if (!updatedPage) return res.status(404).json({ error: "Page not found" });
    res.json(updatedPage);
  } catch (err) {
    res.status(500).json({ error: "Failed to update page" });
  }
};