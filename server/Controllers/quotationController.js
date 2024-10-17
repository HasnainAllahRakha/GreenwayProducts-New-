const Quotation = require("../Models/quotationModel");

// Create a new quotation
exports.createQuotation = async (req, res) => {
  try {
    const { user, product, quantity } = req.body;

    if (!user || !product || !quantity) {
      return res
        .status(400)
        .json({ success: false, message: "All fields are required" });
    }

    const newQuotation = new Quotation({
      user,
      product,
      quantity,
    });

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
    const { quantity, status } = req.body;

    const updateData = {};
    if (quantity) updateData.quantity = quantity;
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
