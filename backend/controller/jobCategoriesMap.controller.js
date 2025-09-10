const { JobCategoryMap, Job, JobCategory, State } = require("../models/associations");

const addJobCategoryMap = async (req, res) => {
  try {
    const { job_id, category_id } = req.body;

    // Fetch complete job and category data
    const [job, category] = await Promise.all([
      Job.findByPk(job_id, {
        include: [{
          model: State,
          attributes: ['id', 'name']
        }]
      }),
      JobCategory.findByPk(category_id)
    ]);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: `Job with ID ${job_id} not found`
      });
    }

    if (!category) {
      return res.status(404).json({
        success: false,
        error: `JobCategory with ID ${category_id} not found`
      });
    }

    // Create the mapping
    const map = await JobCategoryMap.create({
      job_id,
      category_id
    });

    // Prepare complete response data
    const responseData = {
      mapping_id: map.id,
      job: {
        id: job.id,
        user_id: job.user_id,
        posted_date: job.posted_date,
        title: job.title,
        summary: job.summary,
        full_description: job.full_description,
        bottom_description: job.bottom_description,
        company_name: job.company_name,
        company_website: job.company_website,
        website: job.website,
        application_email: job.application_email,
        city: job.city,
        state_id: job.state_id,
        state_name: job.State?.name || null,
        address: job.address,
        pincode: job.pincode,
        source: job.source,
        last_date_to_apply: job.last_date_to_apply,
        skills_required: job.skills_required,
        experience_required: job.experience_required,
        minimum_education: job.minimum_education,
        meta_title: job.meta_title,
        meta_description: job.meta_description,
        created_at: job.createdAt,
        updated_at: job.updatedAt
      },
      category: {
        id: category.id,
        name: category.name,
        title: category.title,
        summary: category.summary,
        full_description: category.full_description,
        meta_title: category.meta_title,
        meta_description: category.meta_description,
        created_at: category.createdAt,
        updated_at: category.updatedAt
      }
    };

    res.status(201).json({
      success: true,
      message: "Mapping created successfully",
      data: responseData
    });

  } catch (error) {
    console.error("Error creating job category mapping:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const getAllMappings = async (req, res) => {
  try {
    const mappings = await JobCategoryMap.findAll({
      include: [
        {
          model: Job,
          include: [{
            model: State,
            attributes: ['id', 'name']
          }],
          attributes: [
            'id', 'user_id', 'posted_date', 'title', 'summary', 
            'full_description', 'bottom_description', 'company_name',
            'company_website', 'website', 'application_email', 'city',
            'state_id', 'address', 'pincode', 'source', 'last_date_to_apply',
            'skills_required', 'experience_required', 'minimum_education',
            'meta_title', 'meta_description', 'createdAt', 'updatedAt'
          ],
          required: false
        },
        {
          model: JobCategory,
          attributes: [
            'id', 'name', 'title', 'summary', 'full_description',
            'meta_title', 'meta_description', 'createdAt', 'updatedAt'
          ],
          required: false
        }
      ],
      order: [['createdAt', 'DESC']]
    });

    // Format the response with all fields
    const formattedMappings = mappings.map(mapping => ({
      mapping_id: mapping.id,
      job: mapping.Job ? {
        ...mapping.Job.get({ plain: true }),
        state_name: mapping.Job.State?.name || null
      } : null,
      category: mapping.JobCategory ? 
        mapping.JobCategory.get({ plain: true }) : null,
      created_at: mapping.createdAt,
      updated_at: mapping.updatedAt
    }));

    res.status(200).json({
      success: true,
      count: formattedMappings.length,
      data: formattedMappings
    });

  } catch (error) {
    console.error("Error fetching job category mappings:", error);
    res.status(500).json({
      success: false,
      error: "Failed to fetch mappings"
    });
  }
};

const getMappingById = async (req, res) => {
  try {
    const { id } = req.params;

    const mapping = await JobCategoryMap.findByPk(id, {
      include: [
        {
          model: Job,
          include: [{
            model: State,
            attributes: ['id', 'name']
          }],
          attributes: [
            'id', 'user_id', 'posted_date', 'title', 'summary', 
            'full_description', 'bottom_description', 'company_name',
            'company_website', 'website', 'application_email', 'city',
            'state_id', 'address', 'pincode', 'source', 'last_date_to_apply',
            'skills_required', 'experience_required', 'minimum_education',
            'meta_title', 'meta_description', 'createdAt', 'updatedAt'
          ]
        },
        {
          model: JobCategory,
          attributes: [
            'id', 'name', 'title', 'summary', 'full_description',
            'meta_title', 'meta_description', 'createdAt', 'updatedAt'
          ]
        }
      ]
    });

    if (!mapping) {
      return res.status(404).json({
        success: false,
        error: `Mapping with ID ${id} not found`
      });
    }

    const responseData = {
      mapping_id: mapping.id,
      job: {
        ...mapping.Job.get({ plain: true }),
        state_name: mapping.Job.State?.name || null
      },
      category: mapping.JobCategory.get({ plain: true }),
      created_at: mapping.createdAt,
      updated_at: mapping.updatedAt
    };

    res.status(200).json({
      success: true,
      data: responseData
    });

  } catch (error) {
    console.error("Error fetching mapping:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const deleteMapping = async (req, res) => {
  try {
    const { id } = req.params;

    const mapping = await JobCategoryMap.findByPk(id, {
      include: [
        {
          model: Job,
          attributes: ['id', 'title']
        },
        {
          model: JobCategory,
          attributes: ['id', 'name']
        }
      ]
    });

    if (!mapping) {
      return res.status(404).json({
        success: false,
        error: `Mapping with ID ${id} not found`
      });
    }

    const deletedData = {
      mapping_id: mapping.id,
      job_id: mapping.Job?.id,
      job_title: mapping.Job?.title,
      category_id: mapping.JobCategory?.id,
      category_name: mapping.JobCategory?.name
    };

    await mapping.destroy();

    res.status(200).json({
      success: true,
      message: "Mapping deleted successfully",
      deleted_data: deletedData
    });

  } catch (error) {
    console.error("Error deleting mapping:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  addJobCategoryMap,
  getAllMappings,
  getMappingById,
  deleteMapping
};