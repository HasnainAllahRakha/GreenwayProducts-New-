// const fs = require("fs");
// const path = require("path");
// const Product = require("../Models/productModel");

// // Controller for uploading image
// exports.uploadImage = (req, res) => {
//   if (!req.file) {
//     return res.status(400).json({ status: false, message: "No file uploaded" });
//   }

//   res.status(200).json({
//     status: true,
//     message: "File uploaded successfully",
//     file: req.file,
//   });
// };

// Controller for deleting image
