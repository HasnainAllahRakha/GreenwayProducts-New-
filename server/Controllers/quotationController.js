const Quotation = require("../Models/quotationModel");
const PotentialCustomer = require("../Models/potentialCustomerModel");

// Create a new quotation
exports.createQuotation = async (req, res) => {
  try {
    const { product, fullName, phoneNumber, email } = req.body;

    if (!fullName || !product || !phoneNumber || !email) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const isPotentialCustomer = await PotentialCustomer.findOne({ email });
    if (!isPotentialCustomer) {
      const potentialCustomer = new PotentialCustomer({ email });
      await potentialCustomer.save();
    }

    const newQuotation = new Quotation(req.body);
    await newQuotation.save();
    res.status(201).json({ success: true, data: newQuotation });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// Get all quotations
exports.getAllQuotations = async (req, res) => {
  try {
    const quotations = await Quotation.find();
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
    const deletedQuotation = await Quotation.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true },
      { new: true }
    );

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
