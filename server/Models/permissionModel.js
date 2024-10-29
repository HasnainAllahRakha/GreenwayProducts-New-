const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema({
  role: {
    type: String,
    required: true,
    enum: ["super admin", "admin", "manager", "viewer"],
  },
  permissions: {
    product: {
      create: { type: Boolean, default: false },
      update: { type: Boolean, default: false },
      statusChange: { type: Boolean, default: false },
    },
    category: {
      create: { type: Boolean, default: false },
      update: { type: Boolean, default: false },
    },
    blog: {
      create: { type: Boolean, default: false },
      update: { type: Boolean, default: false },
      statusChange: { type: Boolean, default: false },
    },
    quotations: {
      statusChange: { type: Boolean, default: false },
    },
  },
});

module.exports = mongoose.model("Permission", permissionSchema);
