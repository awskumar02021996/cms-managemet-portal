const { pool } = require("../db");

const getAllPages = async () => {
  const result = await pool.query("SELECT * FROM pages ORDER BY id DESC");
  return result.rows;
};

const createPage = async ({ title, slug, content }) => {
  const result = await pool.query(
    `INSERT INTO pages (title, slug, content) VALUES ($1, $2, $3) RETURNING *`,
    [title, slug, content]
  );
  return result.rows[0];
};

const updatePage = async (id, { title, slug, content }) => {
  const result = await pool.query(
    `UPDATE pages SET title = $1, slug = $2, content = $3 WHERE id = $4 RETURNING *`,
    [title, slug, content, id]
  );
  return result.rows[0];
};

module.exports = { getAllPages, createPage, updatePage };