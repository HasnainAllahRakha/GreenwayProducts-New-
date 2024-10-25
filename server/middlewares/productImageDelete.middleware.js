const fs = require("fs");
const path = require("path");
const Product = require("../Models/productmodel");

exports.deleteImage = async (req, res, next) => {
  try {
    const { id } = req.params;
    //Checking if the product in present
    const product = await Product.findById(id);
    if (!product) {
      return res
        .status(404)
        .json({ status: false, message: "Product not found" });
    }

    const imagePath = path.join(__dirname, "../", req.body.imagePath);

    // Check if the file exists
    fs.access(imagePath, fs.constants.F_OK, (err) => {
      if (err) {
        return res
          .status(404)
          .json({ status: false, message: "File not found" });
      }

      // Delete the file
      fs.unlink(imagePath, (err) => {
        if (err) {
          return res
            .status(500)
            .json({ status: false, message: "Error deleting file" });
        }

        next();
      });
    });
  } catch (error) {
    res.status(500).json({ status: false, message: error.message });
  }
};
