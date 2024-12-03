const mongoose = require("mongoose");
const headingSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      default: "This site is under maintenance",
    },
  },
  { timestamps: true }
);

const Heading = mongoose.model("Heading", headingSchema);
module.exports = Heading;
