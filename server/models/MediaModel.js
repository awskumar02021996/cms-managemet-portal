const { pool } = require("../db");

const saveMedia = async ({ filename, path, mimetype, created_by }) => {
  const result = await pool.query(
    `INSERT INTO media (filename, path, type, created_by) VALUES ($1, $2, $3, $4) RETURNING *`,
    [filename, path, mimetype, created_by]
  );
  return result.rows[0];
};

module.exports = { saveMedia };