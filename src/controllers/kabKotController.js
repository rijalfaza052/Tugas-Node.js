const kabkotModel = require('../models/kabKotModel');
const getAllKabkot = async (req, res) => {
  try {
    const data = await kabkotModel.getAllKabkot();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getKabkotById = async (req, res) => {
  try {
    const data = await kabkotModel.getKabkotById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: 'Kabkot tidak ditemukan' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const getKabkotByProvinsi = async (req, res) => {
  try {
    const data = await kabkotModel.getKabkotByProvinsi(req.params.provinsi_id);
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const createKabkot = async (req, res) => {
  try {
    const data = await kabkotModel.createKabkot(req.body);
    res.status(201).json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const updateKabkot = async (req, res) => {
  try {
    const data = await kabkotModel.updateKabkot(req.params.id, req.body);
    if (!data) {
      return res.status(404).json({ message: 'Kabkot tidak ditemukan' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
const deleteKabkot = async (req, res) => {
  try {
    const data = await kabkotModel.deleteKabkot(req.params.id);
    if (!data) {
      return res.status(404).json({ message: 'Kabkot tidak ditemukan' });
    }
    res.json({ message: 'Kabkot berhasil dihapus', data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports = {
  getAllKabkot,
  getKabkotById,
  getKabkotByProvinsi,
  createKabkot,
  updateKabkot,
  deleteKabkot,
};