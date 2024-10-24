const Category = require("../Models/categoryModel");
const Product = require("../Models/productmodel");
const Quotation = require("../Models/quotationModel");

exports.getAllCounts = async (req, res) => {
  try {
    const activeProductCount = await Product.countDocuments({ isActive: true });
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
