const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      unique: true,
      required: true,
      maxlength: 28,
    },
    description: {
      type: String,
      required: true,
      maxlength: 80,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      //   required: true,
    },
    images: {
      type: [String],
      //   required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
