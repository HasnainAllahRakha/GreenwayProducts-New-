const multer = require("multer");
const path = require("path");

// Define a function to create a dynamic storage configuration for multiple fields
const fileUploadMulter = (
  uploadPath = "../uploads",
  fileSizeLimit = 25 * 1024 * 1024, // 25 MB
  allowedFileTypes = ["jpeg", "jpg", "png", "gif", "pdf", "txt"],
  fields = [
    { name: "image", maxCount: 1 },
    { name: "images", maxCount: 4 },
  ]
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
    limits: { fileSize: fileSizeLimit },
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

  // Middleware function to handle multiple file uploads
  return (req, res, next) => {
    // Use fields for multiple file uploads
    const uploadHandler = upload.fields(fields);

    uploadHandler(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        // Multer-specific errors
        console.log(err);
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({
            message: `File size should not exceed ${
              fileSizeLimit / (1024 * 1024)
            }MB per file.`,
          });
        } else if (err.code === "LIMIT_UNEXPECTED_FILE") {
          return res.status(400).json({
            err,
            message: `Unexpected file field - check field names and limits.`,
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
