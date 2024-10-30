const Permission = require("../models/permission"); // Import the Permission model

// Create a new permission for a role
exports.createPermission = async (req, res) => {
  try {
    const { role, permissions } = req.body;
    const existingRole = await Admin.findOne({
      role: { $regex: /^super\s*admin$/i },
    });
    if (existingRole) {
      const newPermission = new Permission({ role, permissions });
      await newPermission.save();
      res
        .status(201)
        .json({ message: "Permission created successfully", newPermission });
    }
  } catch (error) {
    res.status(500).json({ message: "Error creating permission", error });
  }
};

// Get permissions for a specific role
exports.getPermissionsByRole = async (req, res) => {
  try {
    const { role } = req.params;
    const permission = await Permission.findOne({ role });
    if (!permission)
      return res
        .status(404)
        .json({ message: "Permissions not found for this role" });
    res.status(200).json(permission);
  } catch (error) {
    res.status(500).json({ message: "Error fetching permissions", error });
  }
};

// Update permissions for a specific role
exports.updatePermission = async (req, res) => {
  try {
    const { role } = req.params;
    const updatedPermissions = req.body.permissions;
    const permission = await Permission.findOneAndUpdate(
      { role },
      { permissions: updatedPermissions },
      { new: true }
    );
    if (!permission)
      return res
        .status(404)
        .json({ message: "Permissions not found for this role" });
    res
      .status(200)
      .json({ message: "Permissions updated successfully", permission });
  } catch (error) {
    res.status(500).json({ message: "Error updating permissions", error });
  }
};
