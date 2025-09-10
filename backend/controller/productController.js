const { ProductCategory } = require("../models/product.model");
const { Product } = require("../models/product.model");
const { ProductVariant } = require("../models/product.model");
const { ProductMedia } = require("../models/product.model");
const multer = require("multer");
const path = require("path");

// Create a new category
const createCategory = async (req, res) => {
  const { name, status } = req.body;

  const created_by = req.user.id; // Assuming you have user authentication

  try {
    // Create the category
    const newCategory = await ProductCategory.create({
      name,
      status,
      created_by,
    });

    // Return the created category
    res.status(201).json({ success: true, data: newCategory });
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Fetch all categories
const getAllCategories = async (req, res) => {
  try {
    const categories = await ProductCategory.findAll({
      attributes: ["id", "name"], // Only fetch necessary fields
    });

    res.status(200).json({ success: true, data: categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

// Create a new product
const createProduct = async (req, res) => {
  const { name, status, primary_category_id } = req.body;
  const created_by = req.user.id; // Assuming you have user authentication

  try {
    // Validate required fields
    if (!name || !status || !primary_category_id) {
      return res.status(400).json({
        success: false,
        error: "Name, status, and primary_category_id are required.",
      });
    }

    // Create the product
    const newProduct = await Product.create({
      name,
      status,
      primary_category_id,
      created_by,
    });

    // Return the created product
    res.status(201).json({ success: true, data: newProduct });
  } catch (error) {
    console.error("Error creating product:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

const createVariant = async (req, res) => {
  try {
    const {
      product_id,
      title,
      description,
      specification,
      default_price,
      status,
    } = req.body;
    const created_by = req.user.id;

    const variant = await ProductVariant.create({
      product_id,
      title,
      description,
      specification,
      default_price,
      status,
      created_by,
    });

    res.status(201).json({ success: true, data: variant });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Multer configuration for file upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // Append the file extension
  },
});

const upload = multer({ storage: storage }).single("file");

const uploadMedia = async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }

    try {
      const { product_id, media_name, file_type, status } = req.body;

      const created_by = req.user.id;

      const media = await ProductMedia.create({
        product_id,
        media_name,
        filename: req.file.filename,
        file_type,
        status,
        created_by,
      });

      res.status(201).json({ success: true, data: media });
    } catch (error) {
      res.status(500).json({ success: false, message: error.message });
    }
  });
};

const getAllProducts = async (req, res) => {
  try {
    const products = await Product.findAll({
      include: [
        {
          model: ProductVariant,
          as: "variants", // Ensure this matches the association alias
        },
        {
          model: ProductMedia,
          as: "media", // Ensure this matches the association alias
        },
      ],
    });

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getProductById = async (req, res) => {
  const { id } = req.params; // Product ID from the URL

  try {
    // Fetch the product from the database
    const product = await Product.findOne({
      where: { id },
      include: [
        { model: ProductVariant, as: "variants" }, // Include variants
        { model: ProductMedia, as: "media" }, // Include media
      ],
    });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, error: "Product not found" });
    }

    // Return the product details
    res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error fetching product details:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

const updateProduct = async (req, res) => {
  const { id } = req.params; // Product ID from the URL
  const { name, status, primary_category_id, variants, media } = req.body;

  try {
    // Update the product
    const [updated] = await Product.update(
      { name, status, primary_category_id },
      { where: { id } }
    );

    if (!updated) {
      return res
        .status(404)
        .json({ success: false, error: "Product not found" });
    }

    // Update variants (if provided)
    if (variants && variants.length > 0) {
      for (const variant of variants) {
        await ProductVariant.update(
          { ...variant },
          { where: { id: variant.id, product_id: id } }
        );
      }
    }

    // Update media (if provided)
    if (media && media.length > 0) {
      for (const mediaItem of media) {
        await ProductMedia.update(
          { ...mediaItem },
          { where: { id: mediaItem.id, product_id: id } }
        );
      }
    }

    // Fetch the updated product
    const updatedProduct = await Product.findOne({
      where: { id },
      include: [
        { model: ProductVariant, as: "variants" },
        { model: ProductMedia, as: "media" },
      ],
    });

    // Return the updated product
    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    console.error("Error updating product:", error);
    res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = {
  createCategory,
  getAllCategories,
  createProduct,
  createVariant,
  uploadMedia,
  getAllProducts,
  getProductById,
  updateProduct,
};
