const mongoose = require("mongoose");
const quotationSchema = new mongoose.Schema(
  {
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    fullName: {
      type: String,
      required: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      requried: true,
      match: /.+\@.+\..+/,
    },
    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending",
    },
    address: {
      type: String,
    },
    message: {
      type: String,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Quotation = mongoose.model("Quotation", quotationSchema);

module.exports = Quotation;
