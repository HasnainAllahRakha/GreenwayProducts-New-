const Heading = require("../Models/headingModel");

// Function to get heading
exports.getHeading = async (req, res) => {
  try {
    const heading = await Heading.findOne();
    if (!heading) {
      return res
        .status(404)
        .json({ status: false, message: "Heading not found" });
    }
    res.status(200).json({ status: true, message: heading });
  } catch (error) {
    res.status(500).json({ status: false, message: "Server error" });
  }
};

// Function to update heading
exports.updateHeading = async (req, res) => {
  const { heading } = req.body;

  if (!heading) {
    return res
      .status(400)
      .json({ status: false, message: "Heading is required" });
  }

  try {
    const updatedHeading = await Heading.findOneAndUpdate(
      {}, // No filter to target the single record
      { heading }, // Update object
      { new: true, upsert: true } // Create new if not exists
    );

    res.json({
      status: true,
      message: "Heading updated successfully",
      data: updatedHeading,
    });
  } catch (error) {
    res.status(500).json({ status: false, message: "Server error" });
  }
};
