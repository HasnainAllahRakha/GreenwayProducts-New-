const PartnerLogo = require("../Models/partnerLogoModel");

// Create a new partner logo
exports.createPartnerLogo = async (req, res) => {
  try {
    const { name } = req.body;
    // const image = req.file ? req.file.path : null;
    // console.log(req.file);
    const image = `${req.file.destination}/${req.file.filename}`;
    if (!image) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    const newLogo = new PartnerLogo({ name, image });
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
    const { name, image } = req.body;
    const updatedLogo = await PartnerLogo.findByIdAndUpdate(
      req.params.id,
      { name, image },
      { new: true, runValidators: true }
    );
    if (!updatedLogo) {
      return res.status(404).json({
        success: false,
        message: "Partner logo not found",
      });
    }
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
    const deletedLogo = await PartnerLogo.findByIdAndDelete(req.params.id);
    if (!deletedLogo) {
      return res.status(404).json({
        success: false,
        message: "Partner logo not found",
      });
    }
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
