const mongoose = require("mongoose");

const potentialCustomerSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      match: /.+\@.+\..+/,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PotentialCustomer", potentialCustomerSchema);
