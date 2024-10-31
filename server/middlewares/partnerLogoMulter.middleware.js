const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: "uploads/partner_logos",
  filename: (req, file, cb) => {
    return cb(
      null,
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 25000000,
  },
});

module.exports = upload;
