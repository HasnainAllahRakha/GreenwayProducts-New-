const Category = require("../Models/categoryModel");
const Product = require("../Models/productmodel");
const Quotation = require("../Models/quotationModel");
const SubCategory = require("../Models/subCategoryModel");
const PotentialCustomer = require("../Models/potentialCustomerModel");

exports.getAllCounts = async (req, res) => {
  try {
    const activeProductCount = await Product.countDocuments({ isActive: true });
    const potentialCustomerCount = await PotentialCustomer.countDocuments();
    const inActiveProductCount = await Product.countDocuments({
      isActive: false,
    });
    const categoryCount = await Category.countDocuments();
    const pendingStatusQuotationCount = await Quotation.countDocuments({
      status: "pending",
    });
    const completedStatusQuotationCount = await Quotation.countDocuments({
      status: "completed",
    });

    const data = {
      activeProductCount,
      inActiveProductCount,
      categoryCount,
      potentialCustomerCount,
      pendingStatusQuotationCount,
      completedStatusQuotationCount,
    };

    res.status(200).json({ status: true, data });
  } catch (error) {
    res.status(500).json({
      status: false,
      message: "Internal Server error",
      error: error.message,
    });
  }
};

exports.subCategoryCountByCategory = async (req, res) => {
  const categoryId = req.params.id;
  try {
    if (!categoryId)
      return res
        .status(400)
        .json({ status: false, message: "category id is required" });
    const subCategoryCountUsingCategoryID = await SubCategory.countDocuments({
      category: categoryId,
    });
    // if (!subCategoryCountUsingCategoryID)
    //   return res
    //     .status(404)
    //     .json({ status: false, message: "This category is no sub category" });
    res
      .status(200)
      .json({ status: true, count: subCategoryCountUsingCategoryID });
  } catch (error) {
    res.stauts(500).json({ status: false, message: "Internal Server error" });
  }
};

exports.productCountBySubCategory = async (req, res) => {
  const subCategoryId = req.params.id;
  try {
    // if (!subCategoryId)
    //   return res
    //     .status(400)
    //     .json({ status: false, message: "sub category id is required" });
    const productCounts = await Product.countDocuments({
      subCategory: subCategoryId,
      isActive: true,
    });
    // if (!productCounts)
    //   return res.status(404).json({
    //     status: false,
    //     message: "No Products available in this sub category",
    //   });
    res.status(200).json({ status: true, productCounts });
  } catch (error) {
    res.stauts(500).json({ status: false, message: "Internal Server error" });
  }
};
exports.productCountByCategory = async (req, res) => {
  const { categoryId } = req.body;
  try {
    // if (!categoryId)
    //   return res
    //     .status(400)
    //     .json({ status: false, message: "category id is required" });
    const productCounts = await Product.countDocuments({
      category: categoryId,
    });
    // if (!productCounts)
    //   return res.status(404).json({
    //     status: false,
    //     message: "No Products available in this category",
    //   });
    res.status(200).json({ status: true, productCounts });
  } catch (error) {
    res.stauts(500).json({ status: false, message: "Internal Server error" });
  }
};
