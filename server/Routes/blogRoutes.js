const express = require("express");
const blogRouter = express.Router();
const blogController = require("../Controllers/blogController");
const upload = require("../middlewares/blogMulter");

blogRouter.post("/create", upload.single("image"), blogController.createBlog);

module.exports = blogRouter;
