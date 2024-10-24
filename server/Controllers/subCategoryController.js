const SubCategory = require("../Models/subCategoryModel");

// Create a new product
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

// // Get all categories
// exports.getAllCategories = async (req, res) => {
//   try {
//     const categories = await Category.find();
//     res.status(200).json({ success: true, data: categories });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// // Get a single category by ID
// exports.getCategoryById = async (req, res) => {
//   try {
//     const category = await Category.findById(req.params.id);

//     if (!category) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found" });
//     }

//     res.status(200).json({ success: true, data: category });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// // Update an existing category by ID
// exports.updateCategory = async (req, res) => {
//   try {
//     const { name, description } = req.body;

//     const updateData = {};
//     if (name) updateData.name = name;

//     if (description) updateData.description = description;

//     if (Object.keys(updateData).length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: "At least one field is required to update",
//       });
//     }

//     const updatedCategory = await Category.findByIdAndUpdate(
//       req.params.id,
//       updateData,
//       { new: true, runValidators: true }
//     );

//     if (!updatedCategory) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found" });
//     }

//     res.status(200).json({ success: true, data: updatedCategory });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };

// // Delete a category by ID
// exports.deleteCategory = async (req, res) => {
//   try {
//     const deletedCategory = await Category.findByIdAndDelete(req.params.id);

//     if (!deletedCategory) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Category not found" });
//     }

//     res
//       .status(200)
//       .json({ success: true, message: "Category deleted successfully" });
//   } catch (error) {
//     res.status(400).json({ success: false, message: error.message });
//   }
// };
