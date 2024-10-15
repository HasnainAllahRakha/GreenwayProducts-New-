const mongoose = require("mongoose");
const adminSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    unique: true,
    maxLength: 28,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    match: /.+\@.+\..+/,
  },
  password: {
    type: String,
    required: true,
    unique: true,
    minLength: 8,
  },
  contactNumber: {
    type: String,
    required: true,
    unique: true,
  },
  gender: {
    type: String,
    enum: ["male", "female", "others"],
    default: "male",
  },
  address: {
    type: String,
  },
  dateOfBirth: {
    type: Date,
    validate: {
      validator: function (value) {
        // Check if the date is in the past
        return value < Date.now();
      },
      message: "Date of birth must be in the past.",
    },
    min: "1900-01-01",
    max: Date.now(),
  },
});

const Admin = mongoose.Model("Admin", adminSchema);

module.exports = Admin;
