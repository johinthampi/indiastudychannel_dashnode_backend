const Cities = require("../models/cities.model");
const College = require("../models/college.model");
const University = require("../models/universities.model");

exports.addCity = async (req, res) => {
    //console.log("cites",req)
  try {
    const { name, state_id, country_id } = req.body;
    const city = await Cities.create({ name,state_id, country_id });
    res.status(201).json(city);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCity = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Cities.destroy({ where: { id } });

    if (deleted) {
      res
        .status(200)
        .json({ message: `City with id ${id} deleted successfully.` });
    } else {
      res.status(404).json({ message: `City with id ${id} not found.` });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCity = async (req, res) => {
  try {
    const { id } = req.params;
    const { name,state_id,country_id } = req.body;

    const city = await Cities.findByPk(id);
    if (!city) {
      return res
        .status(404)
        .json({ message: `City with id ${id} not found.` });
    }

    city.name = name || city.name;
    city.state_id = state_id || city.state_id;
    city.country_id = country_id || city.country_id;
    await city.save();

    res.status(200).json({
      message: `City with id ${id} updated successfully.`,
      city,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllCities = async (req, res) => {
  try {
    const cities = await Cities.findAll({
        include: [
          { model: College, as: 'college' }
        ]
      });
    res.status(200).json({
      success: true,
      cities,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

exports.getCityById = async (req, res) => {
  try {
    const { id } = req.params;
    const city = await Cities.findByPk(id);

    if (!city) {
      return res.status(404).json({
        success: false,
        message: `City with id ${id} not found`,
      });
    }

    res.status(200).json({
      success: true,
      city,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};

// exports.getCitiesByUniversity = async (req, res) => {
//   try {
//     const { university_id } = req.params;
//     const cities = await Cities.findAll({ where: { university_id } });
    
//     res.status(200).json({
//       success: true,
//       cities,
//     });
//   } catch (err) {
//     res.status(500).json({
//       success: false,
//       error: err.message,
//     });
//   }
// };

exports.getCitiesByCollege = async (req, res) => {
  try {
    const { college_id } = req.params;
    const cities = await Cities.findAll({ where: { college_id } });
    
    res.status(200).json({
      success: true,
      cities,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};