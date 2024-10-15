const Admin = require("../Models/adminModel");

exports.registerAdmin = async (req, res) => {
  try {
    const { fullName, email, password, contactNumber, address, dateOfBirt } =
      req.body;
  } catch (error) {}
};
