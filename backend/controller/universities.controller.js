

const { University, State, userModel, Cities, Country } = require("../models/associations");
const path = require("path");
const { Op } = require("sequelize");

const universitiesAdd = async (req, res) => {
  try {
    const universityData = req.body;

    if (req.file) {
      universityData.photo = `/uploads/${req.file.filename}`;
    }

    const newUniversity = await University.create(universityData);
    res.status(201).json({ 
      success: true,
      message: "University added successfully", 
      university: newUniversity 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getAllUniversities = async (req, res) => {
  try {
    const { state_id, country_id, city_id, search } = req.query;

    // Base condition to exclude hidden universities
    const whereCondition = { is_hidden: false };

    // Apply filters if provided
    if (state_id) whereCondition.state_id = state_id;
    if (country_id) whereCondition.country_id = country_id;
    if (city_id) whereCondition.city_id = city_id;
    if (search) {
      whereCondition[Op.or] = [
        { university_name: { [Op.like]: `%${search}%` } },
        { '$city.name$': { [Op.like]: `%${search}%` } },
        { '$State.name$': { [Op.like]: `%${search}%` } }
      ];
    }

    const universities = await University.findAll({
      where: whereCondition,
      include: [
        { 
          model: State, 
          attributes: ["id", "name"] 
        },
        { 
          model: userModel, 
          as: "author", 
          attributes: ["id", "name", "email"] 
        },
        {
          model: Cities,
          as: 'city',
          attributes: ["id", "name"],
        },
        {
          model: Country,
          as: "country",
          attributes: ["id", "name"],
        }
      ]
    });
    
    res.status(200).json({ success: true, universities });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getUniversityById = async (req, res) => {
  try {
    const university = await University.findByPk(req.params.id, {
      include: [
        { 
          model: State, 
          attributes: ["id", "name"] 
        },
        { 
          model: userModel, 
          as: "author", 
          attributes: ["id", "name", "email"] 
        },
        {
          model: Cities,
          as: 'city',
          attributes: ["id", "name"],
        },
        {
          model: Country,
          as: "country",
          attributes: ["id", "name"],
        }
      ]
    });

    if (!university) {
      return res.status(404).json({ message: "University not found" });
    }

    res.status(200).json({ university });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateUniversity = async (req, res) => {
  try {
    // If multer saw a "photo" file, add it into the data to be updated
    if (req.file) {
      req.body.photo = `/uploads/${req.file.filename}`;
    }

    // Try to update
    const [updatedCount] = await University.update(req.body, {
      where: { id: Number(req.params.id) },
    });

    if (updatedCount === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "University not found" 
      });
    }

    const updatedUniversity = await University.findByPk(req.params.id);
    res.status(200).json({
      success: true,
      message: "University updated successfully",
      university: updatedUniversity,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const deleteUniversity = async (req, res) => {
  try {
    const { id } = req.params;
    const university = await University.findByPk(id);

    if (!university) {
      return res.status(404).json({ message: "University not found" });
    }

    // Optional: check if the logged-in user is the university owner
    // if (university.user_id !== req.user.id) {
    //   return res.status(403).json({ message: "Forbidden: Not your university" });
    // }

    await university.destroy();

    res.status(200).json({ message: "University deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const softDeleteUniversity = async (req, res) => {
  try {
    const { id } = req.params;
    const university = await University.findByPk(id);

    if (!university) {
      return res.status(404).json({ message: "University not found" });
    }

    // Optional: check if the logged-in user is the university owner
    // if (university.user_id !== req.user.id) {
    //   return res.status(403).json({ message: "Forbidden: Not your university" });
    // }

    university.is_hidden = true;
    await university.save();

    res.status(200).json({ message: "University hidden successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const uploadUniversityPhoto = async (req, res) => {
  try {
    const { id } = req.params;
    const university = await University.findByPk(id);

    if (!university) {
      return res.status(404).json({ 
        success: false, 
        message: "University not found" 
      });
    }

    if (!req.file) {
      return res.status(400).json({ 
        success: false, 
        message: "No file uploaded" 
      });
    }

    university.photo = `/uploads/${req.file.filename}`;
    await university.save();

    res.status(200).json({ 
      success: true, 
      message: "Photo updated successfully", 
      photo: university.photo 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
};

module.exports = {
  universitiesAdd,
  getAllUniversities,
  getUniversityById,
  updateUniversity,
  deleteUniversity,
  softDeleteUniversity,
  uploadUniversityPhoto
};