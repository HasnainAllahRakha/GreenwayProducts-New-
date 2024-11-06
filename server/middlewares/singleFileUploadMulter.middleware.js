const multer = require("multer");
const path = require("path");

// Define a function to create a dynamic storage configuration
const singleFileUploadMulter = (
  uploadPath = "../uploads/images",
  fileSizeLimit = 25 * 1024 * 1024,
  allowedFileTypes = ["jpeg", "jpg", "png", "gif", "pdf", "txt"],
  fieldName = "image"
) => {
  // Configure storage with a dynamic upload path
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, "..", uploadPath)); // dynamically set upload path
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + "-" + file.originalname); // unique filename
    },
  });

  // Initialize Multer with storage and file size limits
  const upload = multer({
    storage: storage,
    limits: {
      fileSize: fileSizeLimit, // set file size limit dynamically
    },
    fileFilter: (req, file, cb) => {
      // Check for allowed file types
      const fileTypes = new RegExp(allowedFileTypes.join("|")); // dynamically set allowed types
      const extName = fileTypes.test(
        path.extname(file.originalname).toLowerCase()
      );
      const mimeType = fileTypes.test(file.mimetype);

      if (extName && mimeType) {
        cb(null, true);
      } else {
        cb(new Error(`Only ${allowedFileTypes.join(", ")} files are allowed`));
      }
    },
  });

  // Middleware function to handle errors
  return (req, res, next) => {
    upload.single(fieldName)(req, res, (err) => {
      // use dynamic field name here
      if (err instanceof multer.MulterError) {
        // Multer-specific error (e.g., file size limit exceeded)
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            message: `File size should not exceed ${
              fileSizeLimit / (1024 * 1024)
            }MB.`,
          });
        }
        return res.status(400).json({ message: err.message });
      } else if (err) {
        // Other errors (e.g., invalid file type)
        return res.status(400).json({ message: err.message });
      }
      next();
    });
  };
};

// Exporting middleware to use in routes
module.exports = singleFileUploadMulter;
