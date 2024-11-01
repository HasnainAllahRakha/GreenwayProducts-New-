const Quotation = require("../Models/quotationModel");
const PotentialCustomer = require("../Models/potentialCustomerModel");
const nodemailer = require("nodemailer");
const Product = require("../Models/productmodel");

// Create a new quotation
exports.createQuotation = async (req, res) => {
  try {
    const { product, fullName, phoneNumber, email } = req.body;

    if (!fullName || !product || !phoneNumber || !email) {
      return res
        .status(400)
        .json({ status: false, message: "All fields are required" });
    }

    // Fetch product details using the product ID
    const productDetails = await Product.findById(product);
    if (!productDetails) {
      return res
        .status(404)
        .json({ status: false, message: "Product not found" });
    }

    const isPotentialCustomer = await PotentialCustomer.findOne({ email });
    if (!isPotentialCustomer) {
      const potentialCustomer = new PotentialCustomer({ email });
      await potentialCustomer.save();
    }

    const newQuotation = new Quotation(req.body);
    await newQuotation.save();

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
      subject: "Quotation Verification Email",
      html: `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h2 style="color: #4CAF50;">Quotation Confirmation</h2>
        <p>Dear ${fullName},</p>
        <p>Thank you for reaching out to us! We are pleased to inform you that your quotation request has been successfully processed.</p>
        
        <h3 style="color: #4CAF50;">Quotation Details</h3>
        <p><strong>Product Name:</strong> ${productDetails.name}</p>
        <p><strong>Description:</strong> ${productDetails.description}</p>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Phone Number:</strong> ${phoneNumber}</p>
        <p><strong>Email:</strong> ${email}</p>
        
        <p style="font-weight: bold;">Next Steps:</p>
        <ul>
          <li>If you would like to proceed, please reply to this email to confirm.</li>
          <li>If you have any questions or specific requirements, feel free to reach out.</li>
        </ul>
        
        <p>We look forward to assisting you further!</p>
        
        <p>Warm Regards,</p>
        <p><strong>Green Way Products</strong><br>
        Customer Support Team<br>
        Contact: +92301 1143779<br>
        Email: dsz@greenwayproduct.com</p>
      </div>
      `,
    };

    // Send email with quotation details
    await transporter.sendMail(mailOptions);

    res.status(201).json({
      status: true,
      data: newQuotation,
      message: "Your quotation confirmation has been sent to your email",
    });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

// Get all quotations
exports.getAllQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.find().sort({ createdAt: -1 });
    res.status(200).json({ status: true, data: quotations });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

// Get a single quotation by ID
exports.getQuotationById = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res
        .status(404)
        .json({ status: false, message: "Quotation not found" });
    }

    res.status(200).json({ status: true, data: quotation });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

// Update an existing quotation by ID
exports.updateQuotation = async (req, res) => {
  try {
    const { status } = req.body;

    const updateData = {};
    if (status) updateData.status = status;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        status: false,
        message: "At least one field is required to update",
      });
    }

    const updatedQuotation = await Quotation.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedQuotation) {
      return res
        .status(404)
        .json({ status: false, message: "Quotation not found" });
    }

    res.status(200).json({ status: true, data: updatedQuotation });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};

// Delete a quotation by ID
exports.deleteQuotation = async (req, res) => {
  try {
    const deletedQuotation = await Quotation.findByIdAndDelete(req.params.id);

    if (!deletedQuotation) {
      return res
        .status(404)
        .json({ status: false, message: "Quotation not found" });
    }

    res
      .status(200)
      .json({ status: true, message: "Quotation deleted successfully" });
  } catch (error) {
    res.status(400).json({ status: false, message: error.message });
  }
};
