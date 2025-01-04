// controllers/productController.js
const Product = require("../Models/productmodel");
const path = require("path");
const uploadToCloudinary = require("../middlewares/cloudinaryUploader.middleware");
const cloudinary = require("cloudinary").v2;
const { extractPublicId } = require("cloudinary-build-url");

// Create a new product
exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      subCategory,
      colors,
      productCode,
      brand,
      material,
      packageQuantity,
      dimension,
      specialFeature,
      recommendedSurface,
      recommendedUsage,
    } = req.body;

    // Check required fields
    if (!name || !description || !category || !productCode || !brand) {
      return res.status(400).json({
        status: false,
        message: "All required fields must be provided",
      });
    }

    // Check if product with the same name or productCode already exists
    const existingProduct = await Product.findOne({
      $or: [{ name }, { productCode }],
    });
    if (existingProduct) {
      return res.status(400).json({
        success: false,
        message: "Product with this name or product code already exists",
      });
    }

    // Check if images were uploaded
    if (!req.files || req.files.length === 0) {
      return res
        .status(400)
        .json({ status: false, message: "No images uploaded" });
    }

    // Create the new product
    const product = new Product({
      name,
      description,
      category,
      subCategory,
      colors,
      productCode,
      brand,
      material,
      packageQuantity,
      dimension,
      specialFeature,
      recommendedSurface,
      recommendedUsage,
    });

    // Collect all uploaded image URLs
    if (req.files && req.files.length > 0) {
      const folderName = "Greenway"; // Replace with desired Cloudinary folder name

      // Use Promise.all to upload images concurrently
      const uploadedImages = await Promise.all(
        req.files.map(async (file) => {
          const localFilePath = path.resolve(file.path); // Get local file path
          const cloudinaryUrl = await uploadToCloudinary(
            localFilePath,
            folderName
          ); // Upload to Cloudinary
          return cloudinaryUrl; // Return the URL to the Promise array
        })
      );
      product.images = uploadedImages;
    }

    await product.save();

    res.status(201).json({ success: true, data: product });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

// Get all products
exports.getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate({
        path: "category",
        select: "name",
      })
      .populate({
        path: "subCategory",
        select: "name",
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// Get Products by Category ID
exports.getProductByCategoryId = async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.id })
      .populate({
        path: "category",
        select: "name",
      })
      .populate({
        path: "subCategory",
        select: "name",
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// GetActive Products by Category ID
exports.getActiveProductByCategoryId = async (req, res) => {
  try {
    const products = await Product.find({
      $and: [{ category: req.params.id }, { isActive: true }],
    })
      .populate({
        path: "category",
        select: "name",
      })
      .populate({
        path: "subCategory",
        select: "name",
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// GetActive Products by sub Category ID
exports.getActiveProductBySubCategoryId = async (req, res) => {
  try {
    const products = await Product.find({
      $and: [{ subCategory: req.params.id }, { isActive: true }],
    })
      .populate({
        path: "category",
        select: "name",
      })
      .populate({
        path: "subCategory",
        select: "name",
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};
// Get all active products
exports.getActiveProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true })
      .populate({
        path: "category",
        select: "name",
      })
      .populate({
        path: "subCategory",
        select: "name",
      })
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

// Get Product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate({
      path: "category",
    });

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(400).json({ success: false, message: "Internal Server error" });
  }
};

// Update an existing product by ID
exports.updateProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      subCategory,
      colors,
      productCode,
      brand,
      material,
      packageQuantity,
      dimension,
      specialFeature,
      recommendedSurface,
      recommendedUsage,
    } = req.body;

    // Separate $set and $unset updates
    const updateData = {};
    const unsetData = {};

    // Add fields to $set if they are not undefined
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (category) updateData.category = category;
    if (colors) updateData.colors = colors;
    if (productCode) updateData.productCode = productCode;
    if (brand) updateData.brand = brand;
    if (dimension) updateData.dimension = dimension;
    if (material) updateData.material = material;
    if (specialFeature) updateData.specialFeature = specialFeature;
    if (packageQuantity) updateData.packageQuantity = packageQuantity;
    if (recommendedSurface) updateData.recommendedSurface = recommendedSurface;
    if (recommendedUsage) updateData.recommendedUsage = recommendedUsage;

    // Handle subCategory: update or remove
    if (subCategory === null || subCategory === "") {
      unsetData.subCategory = ""; // Mark for removal
    } else if (subCategory) {
      updateData.subCategory = subCategory; // Update subCategory
    }

    if (
      Object.keys(updateData).length === 0 &&
      Object.keys(unsetData).length === 0
    ) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update the product",
      });
    }

    // Combine $set and $unset for the update
    const updateQuery = {};
    if (Object.keys(updateData).length > 0) updateQuery.$set = updateData;
    if (Object.keys(unsetData).length > 0) updateQuery.$unset = unsetData;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateQuery,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server error",
      error: error.message,
    });
  }
};

//Status Change of Product
exports.statusChangeOfProduct = async (req, res) => {
  try {
    const { isActive } = req.body;

    // Create an object with only the fields that are not undefined
    const updateData = { isActive };

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one field is required to update the product",
      });
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: updatedProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: "Internal Server error" });
  }
};

// Delete a product by ID
exports.deleteProduct = async (req, res) => {
  try {
    // Find the product to access its images before deletion
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // Check if images exist and delete all in parallel
    if (product.images && product.images.length > 0) {
      const deletePromises = product.images.map((imageUrl) => {
        const publicId = extractPublicId(imageUrl); // Extract public_id
        return cloudinary.uploader.destroy(publicId); // Return the deletion promise
      });

      try {
        await Promise.all(deletePromises); // Execute all deletions concurrently
      } catch (error) {
        console.error("Error deleting images from Cloudinary:", error);
      }
    }

    // Delete the product document
    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product with images deleted successfully",
    });
  } catch (error) {
    console.error("Error in deleteProduct:", error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

exports.deleteProductImage = async (req, res) => {
  try {
    const { imagePath } = req.body;

    // Find product by ID
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    // Check if the image exists in the product
    if (!product.images.includes(imagePath)) {
      return res
        .status(400)
        .json({ success: false, message: "Image not found in product" });
    }

    // Delete the image from Cloudinary
    try {
      const publicId = extractPublicId(imagePath); // Extract public_id from the image URL
      await cloudinary.uploader.destroy(publicId); // Delete image from Cloudinary
    } catch (error) {
      console.error("Error deleting image from Cloudinary:", error);
      return res.status(500).json({
        success: false,
        message: "Error deleting image from Cloudinary",
      });
    }

    // Filter the image array to remove the specified link
    product.images = product.images.filter((image) => image !== imagePath);

    // Save the updated product
    await product.save();

    return res.status(200).json({ success: true, data: product });
  } catch (error) {
    console.error("Error in deleteImagePath:", error);
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" });
  }
};

    exports.uploadImage = async (req, res) => {
      const { id } = req.params;

      try {
        // Check if the product exists
        const existingProduct = await Product.findById(id);
        if (!existingProduct) {
          return res.status(400).json({
            success: false,
            message: "Product Not found",
          });
        }

        // Check if an image file was uploaded
        if (!req.file) {
          return res
            .status(400)
            .json({ success: false, message: "No images uploaded" });
        }

        // Upload the image to Cloudinary
        let imageUrl;
        try {
          const folderName = "Greenway";
          const localFilePath = path.resolve(req.file.path);
          imageUrl = await uploadToCloudinary(localFilePath, folderName);
        } catch (error) {
          console.error("Error uploading image to Cloudinary:", error);
          return res.status(500).json({
            success: false,
            message: "Error uploading image to Cloudinary",
          });
        }

        // Add the uploaded image URL to the product's images array
        if (existingProduct.images.length < 3) {
          existingProduct.images = [...existingProduct.images, imageUrl];
          await existingProduct.save();
          res.status(201).json({
            success: true,
            message: "Image uploaded Success",
            data: existingProduct,
          });
        } else {
          res
            .status(400)
            .json({ success: false, message: "Only 3 Images are allowed" });
        }
      } catch (error) {
        console.error("Error in uploadImage:", error.message);
        res.status(500).json({ success: false, message: "Internal Server error" });
      }
    };
