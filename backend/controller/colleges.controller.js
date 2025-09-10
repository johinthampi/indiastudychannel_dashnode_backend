const { College, State, University, userModel, Cities, Country, Review } = require("../models/associations");
const path = require("path");
const { Op } = require("sequelize");

const addCollege = async (req, res) => {
  try {
    const collegeData = req.body;

    if (req.file) {
      collegeData.photo = `/uploads/${req.file.filename}`;
    }

    const newCollege = await College.create(collegeData);
    res
      .status(201)
      .json({ message: "College added successfully", college: newCollege });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllColleges = async (req, res) => {
  try {
    const { state_id, country_id, city_id, stream, search } = req.query;

    // Base condition to exclude hidden colleges
    const whereCondition = { is_hidden: false };

    // Apply filters if provided
    if (state_id) whereCondition.state_id = state_id;
    if (country_id) whereCondition.country_id = country_id;
    if (city_id) whereCondition.city_id = city_id;
    if (stream) whereCondition.streams = { [Op.like]: `%${stream}%` }; // Assuming streams is a string field
    if (search) {
      whereCondition[Op.or] = [
        { college_name: { [Op.like]: `%${search}%` } },
        { '$city.name$': { [Op.like]: `%${search}%` } },
        { '$State.name$': { [Op.like]: `%${search}%` } }
      ];
    }

    const colleges = await College.findAll({
      where: whereCondition,
      include: [
        {
          model: State,
          as:"state",
          attributes: ["id", "name"],
        },
        {
          model: University,
          attributes: ["id", ["university_name", "name"]],
        },
        {
          model: userModel,
          as: 'author',
          attributes: ["id", "name", "email"],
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
        },
        
        
      ],
    });

    res.status(200).json({ success: true, colleges });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const getCollegeById = async (req, res) => {
  try {
    const college = await College.findByPk(req.params.id, {
      include: [
        {
          model: State,
          as:"state",
          attributes: ["id", "name"],
        },
        {
          model: University,
          attributes: ["id", ["university_name", "name"]],
        },
        {
          model: userModel,
          as: 'author',
          attributes: ["id", "name", "email"],
        },
        {
          model: Cities,
          as: 'city',
          attributes: ["id", "name"],
        },
      ],
    });

    if (!college) {
      return res
        .status(404)
        .json({ success: false, message: "College not found" });
    }

    res.status(200).json({ success: true, college });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const updateCollege = async (req, res) => {
  try {
    // If multer saw a “photo” file, add it into the data to be updated
    if (req.file) {
      // e.g. multerConfig stores uploads to /uploads/colleges/filename
      req.body.photo = `/uploads/${req.file.filename}`;
    }

    // Try to update
    const [updatedCount] = await College.update(req.body, {
      where: { id: Number(req.params.id) },
    });

    if (updatedCount === 0) {
      return res
        .status(404)
        .json({ success: false, message: "College not found" });
    }

    const updatedCollege = await College.findByPk(req.params.id);
    return res.status(200).json({
      success: true,
      message: "College updated successfully",
      college: updatedCollege,
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

const deleteCollege = async (req, res) => {
  try {
    const college = await College.findByPk(req.params.id);
    
    if (!college) {
      return res.status(404).json({ success: false, message: "College not found" });
    }

    // Soft delete by setting is_hidden to true
    college.is_hidden = true;
    await college.save();

    res.status(200).json({ success: true, message: "College hidden successfully" });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const restoreCollege = async (req, res) => {
  try {
    const college = await College.findByPk(req.params.id);
    if (!college) {
      return res.status(404).json({ message: "College not found" });
    }
    await college.update({ is_hidden: false });
    res.status(200).json({ message: "College restored successfully", college });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const uploadCollegePhoto = async (req, res) => {
  try {
    const { id } = req.params;
    const college = await College.findByPk(id);

    if (!college) {
      return res.status(404).json({ success: false, message: "College not found" });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    college.photo = `/uploads/${req.file.filename}`;
    await college.save();

    res.status(200).json({ success: true, message: "Photo updated successfully", photo: college.photo });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  getAllColleges,
  addCollege,
  getCollegeById,
  updateCollege,
  deleteCollege,
  restoreCollege,
  uploadCollegePhoto
};