const multer = require("multer");
const path = require("path");

// Define a function to create a dynamic storage configuration for single or multiple file uploads
const fileUploadMulter = (
  uploadPath = "../uploads",
  fileSizeLimit = 10 * 1024 * 1024, // 10 MB
  allowedFileTypes = ["jpeg", "jpg", "jpeg", "png", "gif", "pdf", "txt"],
  fieldName = "image",
  maxFileCount = 3, // Only used if uploading multiple files
  isMultiple = false // Flag to determine single or multiple file upload
) => {
  // Configure storage with a dynamic upload path
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      const destinationPath = path.join(__dirname, uploadPath);
      cb(null, destinationPath);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      const sanitizedOriginalName = file.originalname.replace(/\s+/g, "_"); // Replace spaces with underscores
      cb(null, uniqueSuffix + "-" + sanitizedOriginalName); // unique filename
    },
  });

  // Initialize Multer with storage and file size limits
  const upload = multer({
    storage: storage,
    limits: isMultiple
      ? { fileSize: fileSizeLimit, files: maxFileCount }
      : { fileSize: fileSizeLimit },
    fileFilter: (req, file, cb) => {
      // Check for allowed file types
      const fileTypes = new RegExp(`(${allowedFileTypes.join("|")})$`, "i"); // Case-insensitive
      const extName = fileTypes.test(
        path.extname(file.originalname).toLowerCase()
      );
      const mimeType = fileTypes.test(file.mimetype);

      if (extName && mimeType) {
        cb(null, true);
      } else {
        cb(new Error(`Only ${allowedFileTypes.join(", ")} files are allowed.`));
      }
    },
  });

  // Middleware function to handle single or multiple file uploads
  return (req, res, next) => {
    // Determine the appropriate upload handler
    const uploadHandler = isMultiple
      ? upload.array(fieldName, maxFileCount) // Multiple file upload
      : upload.single(fieldName); // Single file upload

    uploadHandler(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        // Multer-specific errors
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            message: `File size should not exceed ${
              fileSizeLimit / (1024 * 1024)
            }MB per file.`,
          });
        } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
          return res.status(400).json({
            message: `Too many files - maximum allowed is ${maxFileCount}.`,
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

module.exports = fileUploadMulter;
