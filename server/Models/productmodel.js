const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      // required: true,
    },
    images: {
      type: [String],
      // required: true,
    },
    subCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "SubCategory",
    },
    colors: {
      type: [String],
    },
    productCode: {
      type: String,
      required: true,
      unique: true,
      maxlength: 15,
    },
    brand: {
      type: String,
      required: true,
    },
    material: {
      type: String,
    },
    packageQuantity: {
      type: Number,
      min: 1,
    },
    dimension: {
      type: String,
    },
    specialFeature: {
      type: String,
    },
    recommendedSurface: {
      type: String,
    },
    recommendedUsage: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);

module.exports = Product;
