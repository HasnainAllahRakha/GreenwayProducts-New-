const express = require("express");
const eventRouter = express.Router();
const eventController = require("../Controllers/eventController");
const { verifyJwt } = require("../middlewares/verifyJwt.middleware");
const loggerMiddleware = require("../middlewares/logger.middleware");
const checkPermission = require("../middlewares/permissionMiddleware");
const { verifyRole } = require("../middlewares/verifyRole.middleware");

// Route to create an event
eventRouter.post(
  "/create",
  verifyJwt,
  loggerMiddleware,
  checkPermission("create", "event"),
  eventController.createEvent // No file upload middleware needed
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
  eventController.updateEvent // No file upload middleware needed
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

eventRouter.delete("/delete/events/:id/image", eventController.deleteImage);

module.exports = eventRouter;
