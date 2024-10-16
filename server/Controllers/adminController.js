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
      return res
        .status(400)
        .json({ status: false, message: "fullName is Required" });
    }

    if (!email) {
      return res
        .status(400)
        .json({ status: false, message: "Email is Required" });
    }

    if (!password) {
      return res
        .status(400)
        .json({ status: false, message: "Password is Required " });
    }

    if (!contactNumber) {
      return res
        .status(400)
        .json({ status: false, message: "Contact Number is Required " });
    }

    const existingAdmin = await Admin.findOne({
      $or: [{ email }, { contactNumber }],
    });
    if (existingAdmin) {
      return res.status(400).json({
        status: false,
        message: "Admin Already register please loging",
      });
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
    res.status(404).json({ status: false, message: error.message });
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
exports.getAdminById = async (req, res) => {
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
exports.updateAdmin = async (req, res) => {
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

// Delete Admin by ID
const deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByIdAndDelete(req.params.id);
    if (!admin) {
      return res.status(404).json({ error: "Admin not found" });
    }
    res.status(200).json({ message: "Admin deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete admin" });
  }
};
