// controllers/productController.js
const Category = require("../Models/categoryModel");

// Create a new product
exports.createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res
        .status(400)
        .json({ succes: false, message: "All fields are required" });
    }

    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(400).json({
        succes: false,
        message: "Product with this name already exists",
      });
    }

    const category = new Category({
      name,
      description,
    });

    await category.save();
    res.status(201).json({ success: true, data: category });
  } catch (error) {
    res.status(400).json({ succes: false, message: error.message });
  }
};
