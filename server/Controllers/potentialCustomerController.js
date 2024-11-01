const PotentialCustomer = require("../Models/potentialCustomerModel");
const nodemailer = require("nodemailer");
const path = require("path");
const potentialCustomer = require("../Models/potentialCustomerModel");

exports.sendCatalogUsingEmail = async (req, res) => {
  const { email } = req.body;
  console.log(path.join(__dirname, "uploads/catalogs/catalog.pdf"));

  // Validate email
  if (!email) {
    return res.status(400).json({ message: "Email is required" });
  }

  try {
    // Check if email already exists
    const existingCustomer = await PotentialCustomer.findOne({ email });
    if (!existingCustomer) {
      // Save email to database
      const potentialCustomer = new PotentialCustomer({ email });
      await potentialCustomer.save();
    }

    // Configure Nodemailer
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.NODE_MAILER_MAIL_ADDRESS,
        pass: process.env.NODE_MAILER_MAIL_PASS_KEY,
      },
    });

    const mailOptions = {
      from: process.env.NODE_MAILER_MAIL_ADDRESS,
      to: email,
      subject: "Catalog Download",
      text: "Please find the catalog attached.",
      attachments: [
        {
          filename: "catalog.pdf",
          path: path.join(__dirname, "../", "uploads/catalogs/catalog.pdf"),
        },
      ],
    };

    // Send email with catalog
    await transporter.sendMail(mailOptions);

    // Success response
    res
      .status(200)
      .json({ status: true, message: "Catalog sent successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: false, message: "Internal Server Error" });
  }
};

exports.getPotentailCustomers = async (req, res) => {
  try {
    const potentialCustomers = await potentialCustomer
      .find()
      .sort({ createdAt: -1 });
    if (potentialCustomers) {
      res.status(200).json({ status: true, data: potentialCustomers });
    } else {
      res
        .status(404)
        .json({ status: false, message: "Potential Customers not found" });
    }
  } catch (error) {
    res.status(500).json({ status: false, message: "Internal server error" });
  }
};
