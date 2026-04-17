const pool = require('../config/db');
const getAllKabkot = async () => {
  const query = `
    SELECT 
      k.id,
      k.nama_kabkot,
      k.provinsi_id,
      p.nama_provinsi
    FROM kabkot k
    LEFT JOIN provinsi p ON k.provinsi_id = p.id
    ORDER BY k.id ASC
  `;
  const result = await pool.query(query);
  return result.rows;
};
const getKabkotById = async (id) => {
  const query = `
    SELECT 
      k.id,
      k.nama_kabkot,
      k.provinsi_id,
      p.nama_provinsi
    FROM kabkot k
    LEFT JOIN provinsi p ON k.provinsi_id = p.id
    WHERE k.id = $1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};
const getKabkotByProvinsi = async (provinsi_id) => {
  const result = await pool.query(
    'SELECT * FROM kabkot WHERE provinsi_id = $1 ORDER BY nama_kabkot ASC',
    [provinsi_id]
  );
  return result.rows;
};
const createKabkot = async (data) => {
  const { nama_kabkot, provinsi_id } = data;
  const result = await pool.query(
    'INSERT INTO kabkot (nama_kabkot, provinsi_id) VALUES ($1, $2) RETURNING *',
    [nama_kabkot, provinsi_id]
  );
  return result.rows[0];
};
const updateKabkot = async (id, data) => {
  const { nama_kabkot, provinsi_id } = data;
  const result = await pool.query(
    'UPDATE kabkot SET nama_kabkot = $1, provinsi_id = $2 WHERE id = $3 RETURNING *',
    [nama_kabkot, provinsi_id, id]
  );
  return result.rows[0];
};
const deleteKabkot = async (id) => {
  const result = await pool.query(
    'DELETE FROM kabkot WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};
module.exports = {
  getAllKabkot,
  getKabkotById,
  getKabkotByProvinsi,
  createKabkot,
  updateKabkot,
  deleteKabkot,
};
