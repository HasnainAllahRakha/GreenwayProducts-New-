// controllers/productController.js
const Product = require("../Models/productModel");

// Create a new product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, category, images } = req.body;

    if (!name || !description || !category || !images) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingProduct = await Product.findOne({ name });
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product with this name already exists",
      });
    }

    const product = new Product({
      name,
      description,
      category,
      images,
    });

    await product.save();
    res.status(201).json({ success: true, data: product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
