import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import TimeSelection from "./TimeSelection";
import { X } from "lucide-react";
const UpdateEventForm = ({ isOpen, onClose,exhibitionData }) => {
  const [formData, setFormData] = useState({
    title: "",
    description1: "",
    description2: "",
    description3: "",
    link: "",
    location: "",
    fromDate: "",
    toDate: "",
    banner: null,
    timeFrom: "",
    timeTo: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState("");
  const [selectedImage, setSelectedImage] = React.useState(null);
  const [isModified, setIsModified] = useState(false);
  const formatDate = (isoDate) => isoDate.split("T")[0];

  // Convert time to comparable format (24-hour)
  const convertTo24Hour = (hour, minute, period) => {
    if (hour === "--" || minute === "--" || period === "--") return null;
    let hr = parseInt(hour);
    if (period === "PM" && hr !== 12) hr += 12;
    if (period === "AM" && hr === 12) hr = 0;
    return `${hr.toString().padStart(2, "0")}:${minute}`;
  };
console.log("Event data is",exhibitionData)
  // Add this new function to compare original and current form data
  const compareFormData = (current, original) => {
    if (!original) return false;

    let hasChanges = false;

    // Compare all fields except bannerImage and status
    const fieldsToCompare = [
      "title",
      "description",
      "link",
      "location",
      "fromDate",
      "toDate",
      "timeFrom",
      "timeTo",
    ];

    for (const field of fieldsToCompare) {
      const currentValue = String(current[field] || "").trim();
      const originalValue = String(original[field] || "").trim();

      if (currentValue !== originalValue) {
        hasChanges = true;
        break;
      }
    }

    // Check for banner image changes
    if (current.bannerImage instanceof File) {
      hasChanges = true;
    }

    return hasChanges;
  };

  const specialCharsRegex = /[<>\/\{\}\[\]\(\)\$%@\|`~]/;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];

  const validateField = (name, value) => {
    const newErrors = { ...errors };

    // Special handling for link field
    if (name === "link") {
      // Only check for special characters other than : and /
      const linkSpecialCharsRegex = /[<>{}\[\]\(\)\$%@\|`~]/;
      if (linkSpecialCharsRegex.test(value)) {
        newErrors[name] = "Special characters are not allowed";
      } else if (!value.startsWith("https://")) {
        newErrors[name] = "Link must start with https://";
      } else {
        delete newErrors[name];
      }
    } else {
      // For all other fields, use the original special character check
      if (specialCharsRegex.test(value)) {
        newErrors[name] = "Special characters are not allowed";
      } else if (value.length > 50) {
        newErrors[name] = "Maximum 50 characters allowed";
      } else {
        delete newErrors[name];
      }
    }

    setErrors(newErrors);
  };

  useEffect(() => {
    if (exhibitionData) {
      const [timeFrom, timeTo] = exhibitionData.time
        ? exhibitionData.time.split(" - ")
        : ["", ""];

      setFormData({
        title: exhibitionData.title || "",
        description: exhibitionData.description || "",
        link: exhibitionData.link || "",
        location: exhibitionData.location || "",
        fromDate: formatDate(exhibitionData.schedule?.fromDate) || "",
        toDate: formatDate(exhibitionData.schedule?.toDate) || "",
        timeFrom: timeFrom || "",
        timeTo: timeTo || "",
        status: exhibitionData.status || "",
      });
    }
  }, [exhibitionData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      const updatedData = { ...prev, [name]: value };
      const isChanged = compareFormData(updatedData, exhibitionData);
      setIsModified(isChanged);
      validateField(name, value);
      return updatedData;
    });
  };

  //Image
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => {
        const updatedData = { ...prev, bannerImage: file };
        setIsModified(compareFormData(updatedData, exhibitionData));
        return updatedData;
      });
    }
  };
  const isFormValid = () => {
    // Basic field validation
    const requiredFields = [
      "title",
      "description",
      "link",
      "location",
      "fromDate",
      "toDate",
    ];
    const hasAllRequiredFields = requiredFields.every(
      (field) => formData[field] && formData[field].trim() !== ""
    );

    // Time validation
    const validateTime = (time) => {
      if (!time) return false;
      const [hours, minutesPeriod] = time.split(":");
      if (!hours || !minutesPeriod) return false;
      const [minutes, period] = minutesPeriod.split(" ");
      return !isNaN(hours) && !isNaN(minutes) && ["AM", "PM"].includes(period);
    };

    const isTimeValid =
      validateTime(formData.timeFrom) && validateTime(formData.timeTo);

    // Validate time range if dates are the same
    let isTimeRangeValid = true;
    if (formData.fromDate === formData.toDate && isTimeValid) {
      const fromTime = convertTo24Hour(
        ...formData.timeFrom.replace(/(AM|PM)/, " $1").split(/[:\ ]/)
      );
      const toTime = convertTo24Hour(
        ...formData.timeTo.replace(/(AM|PM)/, " $1").split(/[:\ ]/)
      );
      isTimeRangeValid = fromTime < toTime;
    }

    // Link validation
    const isLinkValid = formData.link.startsWith("https://");

    return (
      hasAllRequiredFields &&
      isTimeValid &&
      isTimeRangeValid &&
      isLinkValid &&
      Object.keys(errors).length === 0
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormValid()) return;

    const formDataToSubmit = new FormData();
    for (const [key, value] of Object.entries(formData)) {
      if (value instanceof File) {
        formDataToSubmit.append(key, value); // Append the file if it's a file
      } else {
        formDataToSubmit.append(key, value);
      }
    }

    setIsSubmitting(true);
    const loadingToast = toast.loading("Submitting...");

    try {
      await updateEvent(formDataToSubmit);
      toast.success("Event updated successfully!");
      onClose(); // Close modal on success
    } catch (error) {
      toast.error("Failed to update event");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-2xl bg-gray-800 rounded-lg shadow-lg">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
          <div className="bg-gray-800-50 flex items-center justify-center p-4 rounded-md">
            <div className="w-full max-w-2xl bg-gray-800 rounded-lg shadow-lg p-6 adminFormBg">
              <h2 className="text-2xl font-bold text-white mb-6 border-b p-4">
                Update Event
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 adminFieldInput focus:outline-none focus:ring-2 "
                    placeholder="Enter event title"
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm">{errors.title}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border adminFieldInput focus:outline-none focus:ring-2 "
                    placeholder="Enter event description"
                  />
                  {errors.description && (
                    <p className="text-red-500 text-sm">{errors.description}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Link
                  </label>
                  <input
                    type="text"
                    name="link"
                    value={formData.link}
                    onChange={handleChange}
                    className="w-full px-3 py-2 adminFieldInput focus:outline-none focus:ring-2 "
                    placeholder="https://example.com"
                  />
                  {errors.link && (
                    <p className="text-red-500 text-sm">{errors.link}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border adminFieldInput focus:outline-none focus:ring-2 "
                    placeholder="Enter event location"
                  />
                  {errors.location && (
                    <p className="text-red-500 text-sm">{errors.location}</p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-white font-medium">
                      From Date
                    </label>
                    <input
                      type="date"
                      name="fromDate"
                      value={formData.fromDate}
                      onChange={handleChange}
                      min={minDate}
                      className="w-full px-3 py-2 adminFieldInput focus:outline-none focus:ring-2 "
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-white font-medium">
                      To Date
                    </label>
                    <input
                      type="date"
                      name="toDate"
                      value={formData.toDate}
                      onChange={handleChange}
                      min={
                        formData.fromDate
                          ? new Date(formData.fromDate)
                              .toISOString()
                              .split("T")[0]
                          : minDate
                      }
                      className="w-full px-3 py-2 adminFieldInput focus:outline-none focus:ring-2 "
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <TimeSelection
                      label="From Time"
                      timeValue={formData.timeFrom}
                      onChange={(value) => {
                        setFormData((prev) => {
                          const updatedData = {
                            ...prev,
                            timeFrom: value,
                            timeTo: "", // Reset To Time when From Time changes
                          };
                          setIsModified(
                            compareFormData(updatedData, exhibitionData)
                          );
                          return updatedData;
                        });
                      }}
                      isDisabled={!formData.fromDate}
                    />
                  </div>
                  <div className="space-y-2">
                    <TimeSelection
                      label="To Time"
                      timeValue={formData.timeTo}
                      onChange={(value) => {
                        setFormData((prev) => {
                          const updatedData = { ...prev, timeTo: value };
                          setIsModified(
                            compareFormData(updatedData, exhibitionData)
                          );
                          return updatedData;
                        });
                      }}
                      minTime={formData.timeFrom}
                      isDisabled={!formData.fromDate || !formData.timeFrom}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Banner Image (Format allowed: PNG, JPG, JPEG)
                  </label>
                  <div className="relative group w-40 h-40 border-2 border-dashed flex items-center justify-center rounded-lg overflow-hidden">
                    {selectedImage ? (
                      <>
                        <img
                          src={selectedImage}
                          alt="Selected"
                          className="w-full h-full object-cover"
                        />
                        {/* Pencil Icon */}
                        <button
                          onClick={() =>
                            document.getElementById("fileInput").click()
                          }
                          className="absolute bottom-2 right-2 bg-gray-800 text-white p-1 rounded-full "
                          aria-label="Edit Image"
                        >
                          ✏️
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center justify-center w-full h-full">
                        <span className="text-white text-3xl font-bold">
                          +
                        </span>
                      </div>
                    )}
                    <input
                      type="file"
                      id="fileInput"
                      name="bannerImage"
                      onChange={handleFileChange}
                      accept=".jpg,.jpeg,.png"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                  {imageError && (
                    <p className="text-red-500 text-sm">{imageError}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={!isModified || !isFormValid()}
                  className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                    !isModified || !isFormValid()
                      ? "bg-gray-400 cursor-not-allowed"
                      : isSubmitting
                      ? "bg-blue-500 cursor-wait"
                      : "bg-gray-800"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Update Event"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateEventForm;
