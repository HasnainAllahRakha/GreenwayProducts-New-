const Admin = require("../Models/adminModel");

exports.registerAdmin = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      contactNumber,
      gender,
      address,
      dateOfBirth,
    } = req.body;
    if (!fullName) {
      res.status(400).json({ status: false, message: "fullName is Required" });
    }

    if (!email) {
      req.status(400).json({ status: false, message: "Email is Required" });
    }

    if (!password) {
      req.status(400).json({ status: false, message: "Password is Required " });
    }

    const admin = new Admin({
      fullName,
      email,
      password,
      contactNumber,
      gender,
      address,
      dateOfBirth,
    });
    admin.save();
    res.status(201).json({ status: true, data: admin });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

// Get all Admins
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await Admin.find();
    res.status(200).json(admins);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admins" });
  }
};

// Get Admin by ID
const getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findById(req.params.id);
    if (!admin) {
      return res.status(404).json({ error: "Admin not found" });
    }
    res.status(200).json(admin);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch the admin" });
  }
};

// Update Admin by ID
const updateAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!admin) {
      return res.status(404).json({ error: "Admin not found" });
    }
    res
      .status(200)
      .json({ message: "Admin updated successfully", data: admin });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
