const mongoose = require("mongoose");

const potentialCustomerSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      match: /.+\@.+\..+/,
    },
    source: {
      type: String,
      enum: ["catalog", "quotation"],
      default: "catalog",
    },
    visitCount: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PotentialCustomer", potentialCustomerSchema);
