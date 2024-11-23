const Quotation = require("../Models/quotationModel");
const PotentialCustomer = require("../Models/potentialCustomerModel");
const nodemailer = require("nodemailer");
const Product = require("../Models/productmodel");

// Create a new quotation
exports.createQuotation = async (req, res) => {
  try {
    const { product, fullName, phoneNumber, email, message } = req.body;

    if (!fullName || !product || !phoneNumber || !email) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    // Fetch product details using the product ID
    const productDetails = await Product.findById(product);
    if (!productDetails) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    const isPotentialCustomer = await PotentialCustomer.findOne({ email });
    if (isPotentialCustomer) {
      if (isPotentialCustomer.visitCount > 0) {
        isPotentialCustomer.visitCount = isPotentialCustomer.visitCount + 1;
        await isPotentialCustomer.save();
      } else {
        isPotentialCustomer.visitCount = 1;
        await isPotentialCustomer.save();
      }
    }

    if (!isPotentialCustomer) {
      const potentialCustomer = new PotentialCustomer({
        email,
        source: "quotation",
      });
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
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Quotation Confirmation</title>
            <style>
                body {
                    font-family: Arial, sans-serif;
                    color: #333333;
                    background-color: #f9f9f9;
                    margin: 0;
                    padding: 0;
                }
                .container {
                    width: 100%;
                    max-width: 600px;
                    margin: 0 auto;
                    background-color: #ffffff;
                    padding: 20px;
                    box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
                }
                .header {
                    text-align: center;
                    color: #4CAF50;
                }
                .content {
                    line-height: 1.6;
                    font-size: 16px;
                }
                .content p {
                    margin: 15px 0;
                }
                .footer {
                    margin-top: 20px;
                    text-align: center;
                    font-size: 14px;
                    color: #666666;
                }
                .footer .contact-info {
                    margin-top: 10px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h2>Quotation Confirmation</h2>
                </div>
                <div class="content">
                    <p>Dear ${fullName},</p>
                    <p>Thank you for reaching out to us! We are pleased to inform you that your quotation request has been successfully committed.</p>
                    
                    <h3 style="color: #4CAF50;">Quotation Details</h3>
                    <p><strong>Product Name:</strong> ${productDetails.name}</p>
                    <p><strong>Full Name:</strong> ${fullName}</p>
                    <p><strong>Phone Number:</strong> ${phoneNumber}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Message:</strong> ${message}</p>
                    
                    <h3>Next Steps:</h3>
                    <p><strong>Ready to Proceed?</strong> Simply reply to this email to confirm your acceptance, and we will initiate the process promptly.</p>
                    <p><strong>Questions or Adjustments?</strong> Our team is here to assist you with any inquiries or specific requirements you may have.</p>

                    <p>We appreciate the opportunity to serve you and look forward to assisting you further!</p>
                </div>
                <div class="footer">
                    <p>Warm regards,</p>
                    <p><strong>Greenway Products Team</strong></p>
                    <p>Email: <a href="mailto:sales@greenwayproduct.com">sales@greenwayproduct.com</a> | <a href="mailto:globalsales@greenwayproduct.com">globalsales@greenwayproduct.com</a></p>
                    <p class="contact-info">Customer Support Team<br>Contact: +92301 1143779</p>
                </div>
            </div>
        </body>
        </html>
      `,
    };

    // Send email with quotation details
    await transporter.sendMail(mailOptions);

    res.status(201).json({
      success: true,
      data: newQuotation,
      message: "Your quotation confirmation has been sent to your email",
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all quotations
exports.getAllQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: quotations });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get a single quotation by ID
exports.getQuotationById = async (req, res) => {
  try {
    const quotation = await Quotation.findById(req.params.id);

    if (!quotation) {
      return res
        .status(404)
        .json({ success: false, message: "Quotation not found" });
    }

    res.status(200).json({ success: true, data: quotation });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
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
        success: false,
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
        .json({ success: false, message: "Quotation not found" });
    }

    res.status(200).json({ success: true, data: updatedQuotation });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Delete a quotation by ID
exports.deleteQuotation = async (req, res) => {
  try {
    const deletedQuotation = await Quotation.findByIdAndDelete(req.params.id);

    if (!deletedQuotation) {
      return res
        .status(404)
        .json({ success: false, message: "Quotation not found" });
    }

    res
      .status(200)
      .json({ success: true, message: "Quotation deleted successfully" });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
