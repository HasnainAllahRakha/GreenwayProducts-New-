const Logger = require("../Models/loggerModel");

exports.getAllLogs = async (req, res) => {
  try {
    const logs = await Logger.find().sort({ createdAt: -1 });
    res.status(200).json({ status: true, data: logs });
  } catch (error) {
    res.status(500).json({ status: false, message: "Internal Server error" });
  }
};
