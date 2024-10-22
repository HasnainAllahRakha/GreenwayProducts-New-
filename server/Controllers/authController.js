const Admin = require("../Models/adminModel");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");

exports.loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log(req.body);

    if (!email || !password) {
      return res
        .status(400)
        .json({ status: false, message: "All fields are required" });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res
        .status(404)
        .json({ status: false, message: "Invalid Email or Password" });
    }

    const isPasswordCorrect = await bcryptjs.compare(password, admin.password);
    if (!isPasswordCorrect) {
      return res
        .status(404)
        .json({ status: false, message: "Invalid Email or Password" });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: "3d" }
    );

    res.status(200).json({ status: true, token, message: "Login Successfull" });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: false, message: "Internal server error" });
  }
};
