const { Op } = require("sequelize");
const { Job, State, JobCategory, JobCategoryMap, userModel, Cities, Country } = require("../models/associations");

// Helper function for consistent error responses
const handleResponse = (res, success, dataOrMessage, statusCode = 200) => {
  const response = { success };
  if (success) {
    response.data = dataOrMessage;
  } else {
    response.message = dataOrMessage;
  }
  return res.status(statusCode).json(response);
};

const addJob = async (req, res) => {
  try {
    const { categories, ...jobData } = req.body;
    // jobData.user_id = req.user.id; // Set the user from auth middleware
    jobData.posted_date = new Date();
    // Create the job
    const job = await Job.create(jobData);

    // Handle categories if provided
    if (categories && categories.length) {
      // Validate categories
      const validCategories = await JobCategory.findAll({
        where: { id: categories },
        attributes: ['id']
      });
    
      const validCategoryIds = validCategories.map(c => c.id);
    
      if (validCategoryIds.length !== categories.length) {
        return handleResponse(res, false, "One or more category IDs are invalid", 400);
      }
    
      // Now safely associate
      await job.setCategories(validCategoryIds);
    }

    // Fetch the complete job with associations
    const newJob = await Job.findByPk(job.id, {
      include: [
        { model: State, as:"state" ,attributes: ["id", "name"] },
        { model: JobCategory, as:"categories", attributes: ["id", "name",] },
        { model: Cities, as:"city", attributes: ["id", "name"] },
        { model: Country,as:"country", attributes: ["id", "name"] },
        { model: userModel, as: 'author', attributes: ["id", "name", "email"] }
      ]
    });

    handleResponse(res, true, newJob, 201);
  } catch (error) {
    console.error("Add Job Error:", error);
    handleResponse(res, false, error.message, 500);
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) {
      return handleResponse(res, false, "Job not found", 404);
    }

    // Check if user is authorized (owner or admin)
    // if (job.user_id !== req.user.id && !req.user.isAdmin) {
    //   return handleResponse(res, false, "Unauthorized", 403);
    // }

    const deleted = await job.destroy({ force: true });
    handleResponse(res, true, "Job permanently deleted");
  } catch (error) {
    handleResponse(res, false, error.message, 500);
  }
};

const updateJob = async (req, res) => {
  //console.log(req);
  
  try {
    const { categories, ...updateData } = req.body;
    const job = await Job.findByPk(req.params.id, { paranoid: false });

    if (!job) {
      return handleResponse(res, false, "Job not found", 404);
    }

    // Check authorization
    // if (job.user_id !== req.user.id ) {
    //   return handleResponse(res, false, "Unauthorized", 403);
    // }

    // Update job data
    await job.update(updateData);

    // Update categories if provided
    if (categories) {
      await job.setCategories(categories);
    }

    // Fetch updated job with associations
    const updatedJob = await Job.findByPk(job.id, {
      paranoid: false,
      include: [
        { model: State, as:"state" ,attributes: ["id", "name"] },
        { model: JobCategory, as:"categories", attributes: ["id", "name",] },
        { model: Cities, as:"city", attributes: ["id", "name"] },
        { model: Country,as:"country", attributes: ["id", "name"] },
        { model: userModel, as: 'author', attributes: ["id", "name", "email"] }
      ]
    });

    handleResponse(res, true, updatedJob);
  } catch (error) {
    handleResponse(res, false, error.message, 500);
  }
};

const getAllJobs = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      state, 
      city, 
      category,
      country,
      search
    } = req.query;
    
    const offset = (page - 1) * limit;

    const where = { is_hidden: false };
    const include = [
      { 
        model: State, 
        as: "state", 
        attributes: ["id", "name"] 
      },
      { 
        model: JobCategory,
        as: "categories", 
        through: { attributes: [] }, 
        attributes: ["id", "name", "title"] 
      },
      { 
        model: Cities,
        as: "city", 
        attributes: ["id", "name"] 
      },
      {
        model: Country,
        as: "country",
        attributes: ["id", "name"]
      },
      { model: userModel, as: 'author', attributes: ["id", "name", "email"] }
    ];

    // Apply filters
    if (country) {
      include[3].where = { name: country };
    }
    
    if (state) {
      include[0].where = { name: state };
    }
    
    if (city) {
      include[2].where = { name: city };
    }
    
    if (category) {
      include[1].where = { name: category };
    }

    // Search functionality
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { company_name: { [Op.iLike]: `%${search}%` } },
        { summary: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: jobs } = await Job.findAndCountAll({
      where,
      include,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [['posted_date', 'DESC']],
      paranoid: false,
      distinct: true // Important for counting with includes
    });

    handleResponse(res, true, {
      jobs,
      pagination: {
        total: count,
        page: parseInt(page),
        pages: Math.ceil(count / limit),
        limit: parseInt(limit)
      }
    });
  } catch (error) {
    handleResponse(res, false, error.message, 500);
  }
};

const getJobById = async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.id, {
      paranoid: false,
      include: [
        { model: State, as:"state" ,attributes: ["id", "name"] },
        { model: JobCategory, as:"categories", attributes: ["id", "name",] },
        { model: Cities, as:"city", attributes: ["id", "name"] },
        { model: Country,as:"country", attributes: ["id", "name"] },
        { model: userModel, as: 'author', attributes: ["id", "name", "email"] }
      ]
    });

    if (!job) {
      return handleResponse(res, false, "Job not found", 404);
    }

    handleResponse(res, true, job);
  } catch (error) {
    handleResponse(res, false, error.message, 500);
  }
};

const softDeleteJob = async (req, res) => {
  try {
    const jobId = req.params.id;

    const job = await Job.findByPk(jobId);
    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    job.is_hidden = true;
    await job.save();

    await job.destroy(); // ✅ this sets deletedAt

    res.status(200).json({
      success: true,
      message: "Job soft deleted successfully",
      deletedAt: job.deletedAt,
    });
  } catch (error) {
    console.error("Soft delete error:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Additional useful endpoints
const getJobsByCategory = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;
    const { page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const category = await JobCategory.findByPk(categoryId, {
      include: [{
        model: Job,
        through: { attributes: [] },
        where: { is_hidden: false },
        include: [
          { model: State, attributes: ["id", "name"] },
          { model: Cities, attributes: ["id", "name"] }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset)
      }]
    });

    if (!category) {
      return handleResponse(res, false, "Category not found", 404);
    }

    handleResponse(res, true, {
      jobs: category.Jobs,
      category: { id: category.id, name: category.name }
    });
  } catch (error) {
    handleResponse(res, false, error.message, 500);
  }
};

module.exports = {
  addJob,
  deleteJob,
  updateJob,
  getAllJobs,
  getJobById,
  softDeleteJob,
  getJobsByCategory
};