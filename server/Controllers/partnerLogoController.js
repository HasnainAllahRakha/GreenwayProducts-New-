const PartnerLogo = require("../Models/partnerLogoModel");
const uploadToCloudinary = require("../middlewares/cloudinaryUploader.middleware");
const { v2: cloudinary } = require("cloudinary");
const { extractPublicId } = require("cloudinary-build-url");

// Create a new partner logo
exports.createPartnerLogo = async (req, res) => {
  try {
    const { name } = req.body;

    // Check if image was uploaded
    if (!req.files || !req.files.image) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    // Upload image to Cloudinary
    const folderName = "Greenway";
    const imageFile = req.files.image;
    const cloudinaryUrl = await uploadToCloudinary(imageFile, folderName);

    const newLogo = new PartnerLogo({
      name,
      image: cloudinaryUrl,
    });

    await newLogo.save();
    res.status(201).json({
      success: true,
      message: "Partner logo created successfully",
      data: newLogo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server error",
      error: error.message,
    });
  }
};

// Get all partner logos
exports.getAllPartnerLogos = async (req, res) => {
  try {
    const logos = await PartnerLogo.find();
    res.status(200).json({
      success: true,
      message: "Partner logos fetched successfully",
      data: logos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Get a single partner logo by ID
exports.getPartnerLogoById = async (req, res) => {
  try {
    const logo = await PartnerLogo.findById(req.params.id);
    if (!logo) {
      return res.status(404).json({
        success: false,
        message: "Partner logo not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "Partner logo fetched successfully",
      data: logo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Update a partner logo by ID
exports.updatePartnerLogo = async (req, res) => {
  try {
    const { name } = req.body;
    const updateData = { name };

    // Find existing logo
    const existingLogo = await PartnerLogo.findById(req.params.id);
    if (!existingLogo) {
      return res.status(404).json({
        success: false,
        message: "Partner logo not found",
      });
    }

    // Handle image update if new image is uploaded
    if (req.files && req.files.image) {
      const folderName = "Greenway";
      const imageFile = req.files.image;
      const cloudinaryUrl = await uploadToCloudinary(
        imageFile,
        folderName,
        existingLogo.image // Pass existing image URL to delete it
      );
      updateData.image = cloudinaryUrl;
    }

    const updatedLogo = await PartnerLogo.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: "Partner logo updated successfully",
      data: updatedLogo,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

// Delete a partner logo by ID
exports.deletePartnerLogo = async (req, res) => {
  try {
    const logo = await PartnerLogo.findById(req.params.id);
    if (!logo) {
      return res.status(404).json({
        success: false,
        message: "Partner logo not found",
      });
    }

    // Delete image from Cloudinary if it exists
    if (logo.image) {
      try {
        const publicId = extractPublicId(logo.image);
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        console.error("Error deleting image from Cloudinary:", error);
      }
    }

    await PartnerLogo.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Partner logo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
