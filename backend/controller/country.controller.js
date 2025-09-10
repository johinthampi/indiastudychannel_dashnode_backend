// country.controller.js
const College = require("../models/college.model");
const Country = require("../models/Country.model");

exports.addCountry = async (req, res) => {
  try {
    const { name } = req.body;
    const country = await Country.create({ name });
    res.status(201).json(country);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCountry = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Country.destroy({ where: { id } });

    if (deleted) {
      res
        .status(200)
        .json({ message: `Country with id ${id} deleted successfully.` });
    } else {
      res.status(404).json({ message: `Country with id ${id} not found.` });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCountry = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const country = await Country.findByPk(id);
    if (!country) {
      return res
        .status(404)
        .json({ message: `Country with id ${id} not found.` });
    }

    country.name = name || country.name;
    await country.save();

    res.status(200).json({
      message: `Country with id ${id} updated successfully.`,
      country,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCountries = async (req, res) => {
  try {
    const countries = await Country.findAll({
      include: [
        { model: College, as: 'college' }
      ]
    });
    res.status(200).json({
      success: true,
      countries,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

exports.getCountryById = async (req, res) => {
  try {
    const { id } = req.params;
    const country = await Country.findByPk(id);

    if (!country) {
      return res.status(404).json({
        success: false,
        message: `Country with id ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      country,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
