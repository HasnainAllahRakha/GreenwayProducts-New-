const express = require("express");
const router = express.Router();

const productRouter = require("./productRoute");
const categoryRouter = require("./categoryRoute");
const adminRouter = require("./adminRoutes");

router.use("/api/v1/product", productRouter);
router.use("/api/v1/category", categoryRouter);
router.use("/api/v1/admin", adminRouter);

module.exports = router;
