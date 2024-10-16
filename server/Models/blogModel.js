const mongoose = require("mongoose");
const blogSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Admin",
  },
  image: {
    type: String,
  },
});

const adminModel = mongoose.model("Blog", blogSchema);

module.exports = adminModel;
