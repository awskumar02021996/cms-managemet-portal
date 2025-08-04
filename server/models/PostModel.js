const { pool } = require("../db");

const getAllPosts = async () => {
  const result = await pool.query("SELECT * FROM posts ORDER BY created_at DESC");
  return result.rows;
};

const createPost = async ({ title, content, status, created_by }) => {
  const result = await pool.query(
    `INSERT INTO posts (title, content, status, created_by) VALUES ($1, $2, $3, $4) RETURNING *`,
    [title, content, status, created_by]
  );
  return result.rows[0];
};

const updatePost = async (id, { title, content, status }) => {
  const result = await pool.query(
    `UPDATE posts SET title = $1, content = $2, status = $3 WHERE id = $4 RETURNING *`,
    [title, content, status, id]
  );
  return result.rows[0];
};

const deletePostById = async (id) => {
  const result = await pool.query("DELETE FROM posts WHERE id = $1", [id]);
  return result.rowCount > 0;
};

module.exports = { getAllPosts, createPost, updatePost, deletePostById };
