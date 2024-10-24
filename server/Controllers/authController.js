const Admin = require("../Models/adminModel");
const jwt = require("jsonwebtoken");
const bcryptjs = require("bcryptjs");
const nodemailer = require("nodemailer");

// Nodemailer configuration
const transporter = nodemailer.createTransport({
  service: "Gmail", // Use the appropriate email service
  auth: {
    user: process.env.NODE_MAILER_MAIL_ADDRESS,
    pass: process.env.NODE_MAILER_MAIL_PASS_KEY,
  },
});

exports.loginAdmin = async (req, res) => {
  try {
    const { password } = req.body;
    let { username } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ status: false, message: "All fields are required" });
    }

    username = username.toLowerCase();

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

    //remove password from the admin data
    admin.password = undefined;
    res.status(200).json({
      status: true,
      token,
      message: "Login Successfull",
      data: admin,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: false, message: "Internal server error" });
  }
};

exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    // Check if user exists
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(404).json({ message: "Admin not found" });
    }
    // Generate JWT for password reset
    const token = jwt.sign({ email: admin.email }, process.env.JWT_SECRET, {
      expiresIn: "5m",
    });
    // Construct reset URL
    const resetURL = `${req.protocol}://${req.get(
      "host"
    )}/reset-password/${token}`;

    // Send email with reset link
    const mailOptions = {
      to: admin.email,
      from: process.env.NODE_MAILER_MAIL_ADDRESS,
      subject: "Password Reset",
      html: `<p>You requested for a password reset</p>
             <p>Click this <a href="${resetURL}">link</a> to reset your password</p>`,
    };

    await transporter.sendMail(mailOptions);
    res.status(200).json({
      status: true,
      message: "Password reset link sent to your email",
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ status: false, message: "Internal Server error" });
  }
};
