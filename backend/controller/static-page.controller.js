
const { Op } = require("sequelize");

const { default: axios } = require("axios");
const staticPageModel = require("../models/static-pages/static-page.model");

const staticPageController = {
    createStaticPage: async (req, res) => {
        try {
            const { title, name, slug, status = true, fields = [], content = {} } = req.body;
            console.log('Received data:', req.body);

            const findStaticPage = await staticPageModel.findOne({
                where: {
                    slug: slug
                }
            });

            if (findStaticPage) {
                res.status(400).json({ message: "Static page already exists" });
                return;
            }

            // Create the static page in the database
            const newStaticPage = await staticPageModel.create({
                heading: name || title,
                name: name || title,
                // title: title,
                slug: slug,
                content: JSON.stringify(content),
                // fields: JSON.stringify(fields),
                status: status
            });

            // Prepare data for frontend API
            const submitToData = {
                title: title,
                name: name || title,
                slug: slug,
                status: status,
                fields: fields,
                content: content
            };
            console.log('yes');

            // Create the page in Next.js
            console.log(process.env.FRONTEND_URL);

            const createNewPage = await axios.post(
                `${process.env.FRONTEND_URL}/api/static-page/${slug}`,
                submitToData
            );
            console.log('end');


            if (createNewPage?.data) {
                console.log('Frontend page created successfully');
            }

            res.status(201).json({
                message: "Static page created successfully",
                data: newStaticPage
            });
        } catch (error) {
            res.status(500).json({ message: error })
        }
    },
    getAllStaticPages: async (req, res) => {
        try {
            const { query, page = 1, limit = 10, status } = req?.query;
            const offset = (page - 1) * limit;

            let whereClause = {};
            if (query) {
                whereClause.heading = { [Op.iLike]: `%${query}%` };
            }
            if (status !== undefined && status !== 'all') {
                whereClause.status = status === 'true';
            }

            const { count, rows: allStaticPages } = await staticPageModel.findAndCountAll({
                where: whereClause,
                limit: parseInt(limit),
                offset: parseInt(offset),
                order: [['createdAt', 'DESC']]
            });

            res.status(200).json({
                data: allStaticPages,
                pagination: {
                    total: count,
                    currentPage: parseInt(page),
                    totalPages: Math.ceil(count / limit),
                    limit: parseInt(limit)
                }
            });



        } catch (error) {
            res.status(500).json({ message: error.message })
        }
    },
    getStaticPageDetails: async (req, res) => {
        try {
            const { slug } = req.params;
            const findStaticPage = await staticPageModel.findOne({
                where: {
                    slug: slug
                }
            });
            res.status(200).json({
                data: findStaticPage
            })
        } catch (error) {
            res.status(500).json({ message: error.message })
        }
    },

    updateStaticPage: async (req, res) => {
        try {
            const { id } = req.params;
            const { title, name, slug, status, fields = [], content = {} } = req.body;

            // Validate required fields
            if (!title || !slug) {
                return res.status(400).json({ message: "Title and slug are required" });
            }

            const findStaticPage = await staticPageModel.findOne({
                where: {
                    slug: id
                }
            });

            if (!findStaticPage) {
                return res.status(404).json({ message: "Static page not found" });
            }

            // Update the static page in the database
            const [updatedCount] = await staticPageModel.update({
                heading: name || title,
                name: name || title,
                slug: slug,
                content: JSON.stringify(content),
                fields: JSON.stringify(fields),
                status: status
            }, {
                where: { slug: id }
            });

            if (updatedCount === 0) {
                return res.status(400).json({ message: "No changes were made" });
            }

            // Prepare data for frontend API
            const submitToData = {
                title: title,
                name: name || title,
                slug: slug,
                status: status,
                fields: fields,
                content: content
            };

            try {
                // Update the page in Next.js
                const updateResponse = await axios.put(
                    `${process.env.FRONTEND_URL}/api/static-page/${slug}`,
                    submitToData
                );

                if (!updateResponse.data.success) {
                    throw new Error("Frontend update failed");
                }

                const updatedPage = await staticPageModel.findOne({
                    where: { slug: id }
                });

                res.status(200).json({
                    success: true,
                    message: "Static page updated successfully",
                    data: updatedPage
                });
            } catch (frontendError) {
                // Rollback database changes if frontend update fails
                await staticPageModel.update({
                    heading: findStaticPage.heading,
                    name: findStaticPage.name,
                    slug: findStaticPage.slug,
                    content: findStaticPage.content,
                    fields: findStaticPage.fields,
                    status: findStaticPage.status
                }, {
                    where: { slug: id }
                });

                res.status(500).json({
                    success: false,
                    message: "Frontend update failed, changes reverted",
                    error: frontendError.message
                });
            }
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message,
                error: error
            });
        }
    },
    updateStaticPageStatus: async (req, res) => {
        try {
            const { id } = req.params;
            const { status } = req.body;
            
           
            
            const findStaticPage = await staticPageModel.findOne({
                where: { slug: id }
            });
            
            if (!findStaticPage) {
                return res.status(404).json({ 
                    success: false, 
                    message: "Static page not found" 
                });
            }

           
            const updatedCount = await staticPageModel.update(
                { status: status },
                { where: { slug: id } }
            );

            if (updatedCount[0] === 0) {
                return res.status(400).json({ 
                    success: false, 
                    message: "No changes were made" 
                });
            }

            

            const updatedPage = await staticPageModel.findOne({
                where: { slug: id }
            });

            return res.status(200).json({
                success: true,
                message: "Static page status updated successfully",
                data: updatedPage
            });

        } catch (error) {
            console.error('Error updating static page status:', error);
            return res.status(500).json({
                success: false,
                message: "Internal server error",
                error: error.message
            });
        }
    },

    deleteStaticPage: async (req, res) => {
        try {
            const { id } = req.params;
            const findStaticPage = await staticPageModel.findByPk(id);

            if (!findStaticPage) {
                return res.status(404).json({ message: "Static page not found" });
            }
            
            await findStaticPage.destroy();

            await axios.delete(`${process.env.FRONTEND_URL}/api/static-page/${id}`);
            
            return res.status(200).json({ message: "Static page deleted successfully" });
        } catch (error) {
            console.error("Delete static page error:", error);
            return res.status(500).json({ message: error.message });
        }
    },
}


module.exports = {
    staticPageController
}