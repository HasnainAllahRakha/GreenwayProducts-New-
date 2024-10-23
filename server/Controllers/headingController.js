const fs = require("fs");
const path = require("path");

// Path to the heading.json file
const dataPath = path.join(__dirname, "../uploads/heading/heading.json");

// Function to get heading
exports.getHeading = (req, res) => {
  fs.readFile(dataPath, "utf8", (err, data) => {
    if (err) {
      return res
        .status(500)
        .json({ status: false, message: "Error reading file" });
    }
    const headingData = JSON.parse(data);
    res.status(200).json({ status: true, message: headingData });
  });
};

// Function to update heading
exports.updateHeading = (req, res) => {
  const { heading } = req.body;

  if (!heading) {
    return res
      .status(400)
      .json({ status: false, message: "Heading is required" });
  }

  const newHeading = { heading };

  // Write the updated heading back to heading.json
  fs.writeFile(dataPath, JSON.stringify(newHeading, null, 2), "utf8", (err) => {
    if (err) {
      return res
        .status(500)
        .json({ status: false, message: "Error writing file" });
    }
    res.json({
      status: true,
      message: "Heading updated successfully",
      data: heading,
    });
  });
};
