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
