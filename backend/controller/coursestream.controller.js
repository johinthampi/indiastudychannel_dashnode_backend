const Cities = require("../models/cities.model");
const College = require("../models/college.model");
const Country = require("../models/Country.model");
const CourseGroup = require("../models/courseGroup.model");
const CourseStream = require("../models/courseStream.model");
const State = require("../models/state.model");

// Helper function for error handling
const handleError = (res, error, status = 500) => {
  console.error(error);
  return res.status(status).json({ 
    success: false, 
    error: error.message 
  });
};

// Get all course streams with their groups
exports.getAllCourseStreams = async (req, res) => {
  try {
    const streams = await CourseStream.findAll({
      include: [{
        model: CourseGroup,
        as: "groups",
        attributes: ["id", "Group_Name","Summary"],
        through: { attributes: [] }
      }]
    });
    res.status(200).json({ success: true, streams });
  } catch (err) {
    handleError(res, err);
  }
};

// Get single course stream by ID with detailed associations
exports.getCourseStreamById = async (req, res) => {
  try {
    const { id } = req.params;
    const stream = await CourseStream.findByPk(id, {
      include: [
        {
          model: CourseGroup,
          as: "groups",
          attributes: ["id", "Group_Name","Summary"],
          through: { attributes: [] }
        },
        {
          model: College,
          as:"colleges",
          through: { attributes: [] },
          include: [
            { model: Cities, as: "city", attributes: ["id", "name"] },
            { model: State, as:"state", attributes: ["id", "name"] },
            { model: Country, as: "country", attributes: ["id", "name"] },
          ],
        }
      ]
    });

    if (!stream) {
      return res.status(404).json({ 
        success: false, 
        message: `CourseStream with id ${id} not found` 
      });
    }

    res.status(200).json({ success: true, stream });
  } catch (err) {
    handleError(res, err);
  }
};

// Create new course stream with optional groups
exports.addCourseStream = async (req, res) => {
  try {
    const { groupIds, ...streamData } = req.body;

    const newStream = await CourseStream.create(streamData);

    if (groupIds && groupIds.length > 0) {
      await newStream.addGroups(groupIds);
    }

    const streamWithGroups = await CourseStream.findByPk(newStream.id, {
      include: [{
        model: CourseGroup,
        as: "groups",
        attributes: ["id", "Group_Name"],
        through: { attributes: [] }
      }]
    });

    res.status(201).json({ 
      success: true, 
      stream: streamWithGroups 
    });
  } catch (err) {
    handleError(res, err);
  }
};

// Update course stream details
exports.updateCourseStream = async (req, res) => {
  try {
    const { id } = req.params;
    const { groupIds, ...streamData } = req.body; // Destructure groupIds from the request body

    const stream = await CourseStream.findByPk(id);
    if (!stream) {
      return res.status(404).json({ 
        success: false,
        message: `CourseStream with id ${id} not found.` 
      });
    }

    // Update stream attributes
    await stream.update(streamData);

    // Update associated groups if groupIds is provided
    if (groupIds && Array.isArray(groupIds)) {
      await stream.setGroups(groupIds); // Replace existing groups with new groupIds
    }

    // Fetch the updated stream with associated groups
    const updatedStream = await CourseStream.findByPk(id, {
      include: [{
        model: CourseGroup,
        as: "groups",
        attributes: ["id", "Group_Name"],
        through: { attributes: [] }
      }]
    });

    res.status(200).json({ 
      success: true,
      stream: updatedStream 
    });
  } catch (err) {
    handleError(res, err);
  }
};
// Delete a course stream
exports.deleteCourseStream = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await CourseStream.destroy({ where: { id } });

    if (!deleted) {
      return res.status(404).json({ 
        success: false,
        message: `CourseStream with id ${id} not found.` 
      });
    }

    res.status(200).json({ 
      success: true,
      message: `CourseStream with id ${id} deleted successfully.` 
    });
  } catch (err) {
    handleError(res, err);
  }
};

// Add groups to a course stream
exports.addGroupsToStream = async (req, res) => {
  try {
    const { streamId } = req.params;
    const { groupIds } = req.body;

    const stream = await CourseStream.findByPk(streamId);
    if (!stream) {
      return res.status(404).json({ 
        success: false,
        message: 'CourseStream not found' 
      });
    }

    await stream.addGroups(groupIds);
    const updatedStream = await CourseStream.findByPk(streamId, {
      include: [{
        model: CourseGroup,
        as: 'groups',
        through: { attributes: [] }
      }]
    });

    res.status(200).json({ 
      success: true,
      stream: updatedStream 
    });
  } catch (err) {
    handleError(res, err);
  }
};

// Remove groups from a course stream
exports.removeGroupsFromStream = async (req, res) => {
  try {
    const { streamId } = req.params;
    const { groupIds } = req.body;

    const stream = await CourseStream.findByPk(streamId);
    if (!stream) {
      return res.status(404).json({ 
        success: false,
        message: 'CourseStream not found' 
      });
    }

    await stream.removeGroups(groupIds);
    const updatedStream = await CourseStream.findByPk(streamId, {
      include: [{
        model: CourseGroup,
        as: 'groups',
        through: { attributes: [] }
      }]
    });

    res.status(200).json({ 
      success: true,
      stream: updatedStream 
    });
  } catch (err) {
    handleError(res, err);
  }
};

// Get all groups for a specific course stream
exports.getStreamGroups = async (req, res) => {
  try {
    const { streamId } = req.params;
    
    const stream = await CourseStream.findByPk(streamId, {
      include: [{
        model: CourseGroup,
        as: 'groups',
        through: { attributes: [] }
      }]
    });

    if (!stream) {
      return res.status(404).json({ 
        success: false,
        message: 'CourseStream not found' 
      });
    }

    res.status(200).json({ 
      success: true,
      groups: stream.groups 
    });
  } catch (err) {
    handleError(res, err);
  }
};