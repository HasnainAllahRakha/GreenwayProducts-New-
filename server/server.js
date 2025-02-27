// Calling Packages
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const routes = require("./Routes/index");
const cors = require("cors");
const path = require("path");
const fileUpload = require("express-fileupload");

// Creating Constants
const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://www.greenwayproducts.eu/",
      "https://greenway-products-backend.vercel.app/"
    ],
  })
);

// Using Express to Handle Json Response
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// file path middleware setting
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Use to Print the Path and method of the routes
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp/",
    limits: { fileSize: 25 * 1024 * 1024 },
  })
);
// Assigning Path to Api
app.use(routes);

// Mongo DB, Server setup & connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(
        "MongoDB is Setup and Server is running on " + process.env.PORT
      );
    });
  })
  .catch((error) => {
    console.log(error);
  });
