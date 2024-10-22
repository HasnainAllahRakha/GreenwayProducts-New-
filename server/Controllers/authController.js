const Admin = require("../Models/adminModel");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");

exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log(req.body);

    if (!username || !password) {
      return res
        .status(400)
        .json({ status: false, message: "All fields are required" });
    }

    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res
        .status(404)
        .json({ status: false, message: "Invalid username or Password" });
    }

    const isPasswordCorrect = await bcryptjs.compare(password, admin.password);
    if (!isPasswordCorrect) {
      return res
        .status(404)
        .json({ status: false, message: "Invalid username or Password" });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    res
      .status(200)
      .json({
        status: true,
        token,
        message: "Login Successfull",
        data: { username: admin.username, fullName: admin.fullName },
      });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: false, message: "Internal server error" });
  }
};
