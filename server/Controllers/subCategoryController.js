const SubCategory = require("../Models/subCategoryModel");
const Product = require("../Models/productmodel");

// Create a new Sub Category
exports.createSubCategory = async (req, res) => {
  try {
    const { name, category, description } = req.body;

    if (!name || !description || !category) {
      return res
        .status(400)
        .json({ succes: false, message: "All fields are required" });
    }

    const existingSubCategory = await SubCategory.findOne({ name });
    if (existingSubCategory) {
      return res.status(400).json({
        succes: false,
        message: "Sub Category already exists",
      });
    }

    const imageURL = `/uploads/product_images/${req.file.filename}`;

    const subCategory = new SubCategory({
      name,
      description,
      category,
      image: imageURL,
    });

    await subCategory.save();
    res.status(201).json({ success: true, data: subCategory });
  } catch (error) {
    res.status(400).json({ succes: false, message: error.message });
  }
};

// Get all Sub categories
exports.getAllSubCategories = async (req, res) => {
  try {
    const subCategory = await SubCategory.find();
    res.status(200).json({ success: true, data: subCategory });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server error" });
  }
};

// Get a single Sub category by ID
exports.getSubCategoryById = async (req, res) => {
  try {
    const subCategory = await SubCategory.findById(req.params.id);

    if (!subCategory) {
      return res
        .status(404)
        .json({ success: false, message: "Sub Category not found" });
    }

    res.status(200).json({ success: true, data: subCategory });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Update an existing Sub category by ID
exports.updateSubCategory = async (req, res) => {
  try {
    const { name, category, description } = req.body;

    const updateData = {};
    if (name) updateData.name = name;
    if (category) updateData.description = category;
    if (description) updateData.description = description;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update",
      });
    }

    const updatedSubCategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedSubCategory) {
      return res
        .status(404)
        .json({ success: false, message: "Sub Category not found" });
    }

    res.status(200).json({ success: true, data: updatedSubCategory });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server error" });
  }
};

// Delete a sub category by ID
exports.deleteSubCategory = async (req, res) => {
  try {
    if (!deletedSubCategory) {
      return res
        .status(404)
        .json({ success: false, message: "Sub Category not found" });
    }

    const products = await Product.find({ subCategory: req.params.id });
    if (products.length > 0) {
      return res.status(400).json({
        status: false,
        message: "Can't delete!!! This sub category has already in use.",
      });
    }

    const deletedSubCategory = await SubCategory.findByIdAndDelete(
      req.params.id
    );

    res
      .status(200)
      .json({ success: true, message: "Category deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server error" });
  }
};
// Get all sub categories by cat_id
exports.getSubCatByCatId = async (req, res) => {
  try {
    const subCatbyCatId = await SubCategory.find({ category: req.params.id });

    if (!subCatbyCatId) {
      return res.status(404).json({
        success: false,
        message: "Sub-Category/Categories by Category not found",
      });
    }

    res.status(200).json({ success: true, data: subCatbyCatId });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server error" });
  }
};
