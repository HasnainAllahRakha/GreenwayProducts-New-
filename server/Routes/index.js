const express = require("express");
const router = express.Router();

const productRouter = require("./productRoute");
const categoryRouter = require("./categoryRoute");

router.use("/api/v1/product", productRouter);
router.use("/api/v1/category", categoryRouter);

module.exports = router;
