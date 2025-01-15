const uploadToCloudinary = require("../middlewares/cloudinaryUploader.middleware");
const Event = require("../Models/eventModel");
const path = require("path");

// Create Event
exports.createEvent = async (req, res) => {
  try {
    const {
      title,
      description1,
      description2,
      description3,
      link,
      location,
      fromDate,
      toDate,
      time,
    } = req.body;

    if (!title || !location || !fromDate || !toDate) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newEvent = new Event({
      title,
      link,
      description1,
      description2,
      description3,
      location,
      schedule: { fromDate, toDate },
      time,
    });

    const folderName = "Greenway";

    // Handle banner image upload
    if (req.files && req.files["banner"] && req.files["banner"][0]) {
      const bannerFile = req.files["banner"][0];
      const localFilePath = path.resolve(bannerFile.path);
      const cloudinaryUrl = await uploadToCloudinary(localFilePath, folderName);
      newEvent.bannerImage = cloudinaryUrl;
    }

    // Handle gallery images upload
    if (req.files && req.files["images"] && req.files["images"].length > 0) {
      const uploadedImages = await Promise.all(
        req.files["images"].map(async (file) => {
          const localFilePath = path.resolve(file.path);
          const cloudinaryUrl = await uploadToCloudinary(
            localFilePath,
            folderName
          );
          return cloudinaryUrl;
        })
      );
      newEvent.images = uploadedImages;
    }

    await newEvent.save();

    res.status(201).json({
      success: true,
      message: "Event created successfully.",
      data: newEvent,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating event.",
      error: error.message,
    });
  }
};

// Get All events
exports.getAllEvents = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query; // Default to page 1, 5 events per page

    // Paginate the results
    const events = await Event.find()
      .sort({ "schedule.fromDate": -1 }) // Sort by start date (descending)
      .skip((page - 1) * limit) // Skip previous pages
      .limit(Number(limit)); // Limit the number of documents per page

    const totalEvents = await Event.countDocuments();

    res.status(200).json({
      success: true,
      totalEvents,
      totalPages: Math.ceil(totalEvents / limit),
      currentPage: Number(page),
      events,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching events.",
      error: error.message,
    });
  }
};

// // Get Event by ID
// exports.getEventById = async (req, res) => {
//   try {
//     const { id } = req.params;

//     // Find the event by its ID
//     const event = await Event.findById(id);

//     if (!event) {
//       return res.status(404).json({
//         success: false,
//         message: "Event not found.",
//       });
//     }

//     res.status(200).json({
//       success: true,
//       event,
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error fetching the event.",
//       error: error.message,
//     });
//   }
// };

// Get Event by status
exports.getEventsByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const events = await Event.find({ status })
      .sort({ "schedule.fromDate": 1 })
      .skip(skip)
      .limit(limit);

    const total = await Event.countDocuments({ status });

    if (!events.length) {
      return res.status(404).json({
        success: false,
        message: `No ${status} events found.`,
      });
    }

    res.status(200).json({
      success: true,
      data: events,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalEvents: total,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching events.",
      error: error.message,
    });
  }
};

// // Update the event
// exports.updateEvent = async (req, res) => {
//   try {
//     const {
//       title,
//       description,
//       link,
//       fromDate,
//       toDate,
//       location,
//       pastEventDetails,
//     } = req.body;

//     const event = await Event.findOne();
//     if (!event) {
//       return res
//         .status(404)
//         .json({ success: false, message: "No event found to update." });
//     }

//     if (fromDate && toDate && new Date(fromDate) >= new Date(toDate)) {
//       return res.status(400).json({
//         success: false,
//         message: "fromDate must be earlier than toDate.",
//       });
//     }

//     // Update fields
//     if (title) event.title = title;
//     if (description) event.description = description;
//     if (link) event.link = link;
//     if (fromDate) event.fromDate = fromDate;
//     if (toDate) event.toDate = toDate;
//     if (location) event.location = location;
//     if (pastEventDetails) event.pastEventDetails = pastEventDetails;

//     await event.save();
//     res
//       .status(200)
//       .json({ success: true, message: "Event updated successfully.", event });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error updating event.",
//       error: error.message,
//     });
//   }
// };

// // Delete the event
// exports.deleteEvent = async (req, res) => {
//   try {
//     if (!req.params.id) {
//       return res.status(400).json({
//         success: false,
//         message: "Event Id will be required.",
//       });
//     }

//     const event = await Event.findByIdAndDelete(req.params.id);
//     if (!event) {
//       return res
//         .status(404)
//         .json({ success: false, message: "No event found to delete." });
//     }

//     res
//       .status(200)
//       .json({ success: true, message: "Event deleted successfully." });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: "Error deleting event.",
//       error: error.message,
//     });
//   }
// };

// // Logic to extract image URLs from uploaded file(s)
// const getImageUrls = (files) => {
//   if (Array.isArray(files)) {
//     // Handle multiple files
//     return files.map((file) => {
//       // Get the full path of the uploaded image
//       const imagePath = file.path;

//       // Extract the relative URL by removing the leading part of the path and replace backslashes with forward slashes
//       return path
//         .join(imagePath.substring(imagePath.indexOf("\\uploads")))
//         .replace(/\\/g, "/");
//     });
//   } else if (files && files.path) {
//     // Handle a single file
//     const imagePath = files.path;

//     // Extract the relative URL by removing the leading part of the path and replace backslashes with forward slashes
//     return path
//       .join(imagePath.substring(imagePath.indexOf("\\uploads")))
//       .replace(/\\/g, "/");
//   } else {
//     // Handle case where no file(s) are provided
//     return null;
//   }
// };
