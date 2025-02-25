const express = require("express");
const eventRouter = express.Router();
const eventController = require("../Controllers/eventController");
const fileUploadMulter = require("../middlewares/fileUploadMulter.middleware");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");

const uploadImages = fileUploadMulter(
  "../uploads", // Upload path
  25 * 1024 * 1024, // File size limit (25MB)
  ["jpeg", "jpg", "png"], // Allowed file types
  (fields = [
    { name: "banner", maxCount: 1 },
    { name: "images", maxCount: 3 },
  ])
);
// Route to create an event
eventRouter.post(
  "/create",
  uploadImages,
  verifyJwt,
  loggerMiddleware,
  checkPermission("create", "event"),
  eventController.createEvent
);

// Route to get the event
eventRouter.get("/get-all", eventController.getAllEvents);
eventRouter.get("/get-by-id/:id", eventController.getEventById);
eventRouter.get("/get-by-status/:status", eventController.getEventsByStatus);

// Route to update the event
eventRouter.put(
  "/update/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("update", "event"),
  fileUploadMulter(
    (uploadPath = "../uploads"),
    (fileSizeLimit = 25 * 1024 * 1024), // 25 MB
    (allowedFileTypes = ["jpeg", "jpg", "png", "gif", "pdf", "txt"]),
    (fields = [
      { name: "banner", maxCount: 1 },

      { name: "images", maxCount: 4 },
    ])
  ),
  eventController.updateEvent
);

// Route to change event status
eventRouter.patch(
  "/status-change/:id",
  verifyJwt,
  loggerMiddleware,
  checkPermission("statusChange", "event"),
  eventController.statusChangeOfEvent
);

// Route to delete the event
eventRouter.delete(
  "/:id",
  verifyJwt,
  loggerMiddleware,
  verifyRole("superAdmin"),
  eventController.deleteEvent
);


router.delete('/delete/events/:id/image', eventController.deleteImage);

module.exports = eventRouter;
