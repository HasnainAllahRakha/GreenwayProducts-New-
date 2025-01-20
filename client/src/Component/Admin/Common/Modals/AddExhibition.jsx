import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import TimeSelection from "./TimeSelection";
import { X } from "lucide-react";
import config from "../../../../Config/config";
const EventForm = ({ isOpen, onClose, onAddexhibition }) => {
  if (!isOpen) return null;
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

  const specialCharsRegex = /[<>\/\{\}\[\]\(\)\$%@\|`~]/;
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split("T")[0];
  const token = localStorage.getItem("token");

  const createEvent = async (formData) => {
    // Assuming `formData` is your FormData object
    const timeFrom = formData.get("timeFrom"); // Retrieve timeFrom
    const timeTo = formData.get("timeTo"); // Retrieve timeTo
    // Combine them into a single time field
    if (timeFrom && timeTo) {
      const combinedTime = `${timeFrom}-${timeTo}`;
      formData.set("time", combinedTime); // Set the merged time
      formData.delete("timeFrom"); // Optional: Remove timeFrom
      formData.delete("timeTo"); // Optional: Remove timeTo
    }
    console.log("Form data is",formData);
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/event/create`,
        {
          method: "POST",
          body: formData,
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to create event");
      }

      const data = await response.json();
      return data;
    } catch (error) {
      toast.error("Error creating event");
      throw error;
    }
  };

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
      } else if (value.length > 500) {
        newErrors[name] = "Maximum 500 characters allowed";
      } else {
        delete newErrors[name];
      }
    }

    setErrors(newErrors);
  };

  const convertTo24Hour = (hour, minute, period) => {
    if (hour === "--" || minute === "--" || period === "--") return null;
    let hr = parseInt(hour);
    if (period === "PM" && hr !== 12) hr += 12;
    if (period === "AM" && hr === 12) hr = 0;
    return `${hr.toString().padStart(2, "0")}:${minute}`;
  };

  useEffect(() => {
    if (
      formData.fromDate &&
      formData.toDate &&
      new Date(formData.fromDate) > new Date(formData.toDate)
    ) {
      setFormData((prev) => ({ ...prev, toDate: "" }));
    }
  }, [formData.fromDate]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    // Validate and enforce correct date order
    if (name === "toDate" && formData.fromDate) {
      const fromDate = new Date(formData.fromDate);
      const toDate = new Date(value);

      // Prevent invalid To Date
      if (toDate < fromDate) {
        alert("To Date cannot be earlier than From Date.");
        return;
      }
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
    validateField(name, value);
  };

  //Image
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
      if (!allowedTypes.includes(file.type)) {
        setImageError(
          "Invalid file type. Please select a PNG, JPG, or JPEG file."
        );
        setFormData((prev) => ({ ...prev, banner: null }));
        setSelectedImage(null); // Reset preview
        return;
      }

      setImageError(""); // Clear error
      setFormData((prev) => ({ ...prev, banner: file })); // Set file for backend
      setSelectedImage(URL.createObjectURL(file)); // Image preview
    }
  };

  const isFormValid = () => {
    // Check if all parts of time are selected for both From and To Time
    const isTimeComplete = (time) => {
      const timeParts = time.split(":");
      return (
        (timeParts.length === 2 && timeParts[1].includes("AM")) ||
        timeParts[1].includes("PM")
      );
    };

    const areTimesValid =
      formData.timeFrom &&
      formData.timeTo &&
      isTimeComplete(formData.timeFrom) &&
      isTimeComplete(formData.timeTo) &&
      // Ensure the time ranges are valid if on the same day
      (formData.fromDate !== formData.toDate ||
        convertTo24Hour(formData.timeFrom) < convertTo24Hour(formData.timeTo));

    return (
      Object.keys(errors).length === 0 &&
      Object.values(formData).every(
        (value) => value !== "" && value !== null
      ) &&
      formData.banner !== null &&
      areTimesValid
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
      console.log("Submitting data", formDataToSubmit);
      await createEvent(formDataToSubmit); // Assuming createEvent handles FormData
      toast.update(loadingToast, {
        render: "Event created successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });
      setFormData({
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

      onAddexhibition();
    } catch (error) {
      toast.update(loadingToast, {
        render: "Failed to create event",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
        onClick={onClose}
      />
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative w-full max-w-2xl bg-gray-800 rounded-lg shadow-lg">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 text-gray-500 hover:text-gray-700"
          >
            <X size={24} />
          </button>
          <div className="bg-gray-800 flex items-center justify-center p-4 rounded-md">
            <div className="w-full max-w-2xl rounded-lg shadow-lg p-6 bg-gray-800">
              <h2 className="text-2xl font-bold text-white mb-6 border-b border-green-100 p-4">
                Create Event
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-white font-medium">Title</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-700 focus:outline-none focus:ring-2 "
                    placeholder="Enter event title"
                  />
                  {errors.title && (
                    <p className="text-red-500 text-sm">{errors.title}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Description 1
                  </label>
                  <textarea
                    name="description1"
                    value={formData.description1}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border bg-gray-700 focus:outline-none focus:ring-2 "
                    placeholder="Enter event description"
                  />
                  {errors.description1 && (
                    <p className="text-red-500 text-sm">
                      {errors.description1}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Description 2
                  </label>
                  <textarea
                    name="description2"
                    value={formData.description2}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border bg-gray-700 focus:outline-none focus:ring-2 "
                    placeholder="Enter event description"
                  />
                  {errors.description2 && (
                    <p className="text-red-500 text-sm">
                      {errors.description2}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Description 3
                  </label>
                  <textarea
                    name="description3"
                    value={formData.description3}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border bg-gray-700 focus:outline-none focus:ring-2 "
                    placeholder="Enter event description"
                  />
                  {errors.description3 && (
                    <p className="text-red-500 text-sm">
                      {errors.description3}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label className="block text-white font-medium">Link</label>
                  <input
                    type="text"
                    name="link"
                    value={formData.link}
                    onChange={handleChange}
                    className="w-full px-3 py-2 bg-gray-700 focus:outline-none focus:ring-2 "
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
                    className="w-full px-3 py-2 border bg-gray-700 focus:outline-none focus:ring-2 "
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
                      className="w-full px-3 py-2 bg-gray-700 focus:outline-none focus:ring-2 "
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
                      className="w-full px-3 py-2 bg-gray-700 focus:outline-none focus:ring-2 "
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <TimeSelection
                      label="From Time"
                      timeValue={formData.timeFrom}
                      onChange={(value) => {
                        setFormData((prev) => ({
                          ...prev,
                          timeFrom: value,
                          timeTo: "", // Reset To Time when From Time changes
                        }));
                      }}
                      isDisabled={!formData.fromDate} // Disable if no date selected
                    />
                  </div>
                  <div className="space-y-2">
                    <TimeSelection
                      label="To Time"
                      timeValue={formData.timeTo}
                      onChange={(value) =>
                        setFormData((prev) => ({ ...prev, timeTo: value }))
                      }
                      minTime={formData.timeFrom} // Pass the minimum time
                      isDisabled={!formData.fromDate || !formData.timeFrom} // Disable if no From Time or date
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-white font-medium">
                    Banner Image (Format allowed: PNG, JPG, JPEG)
                  </label>
                  <div className="relative group w-40 h-40 border-2 border-dashed border-green-700 flex items-center justify-center rounded-lg overflow-hidden">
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
                          className="absolute bottom-2 right-2 bg-green-600 text-white p-1 rounded-full hover:bg-green-800"
                          aria-label="Edit Image"
                        >
                          ✏️
                        </button>
                      </>
                    ) : (
                      <div className="flex items-center justify-center w-full h-full">
                        <span className="text-white group-hover:text-blue-400 text-3xl font-bold">
                          +
                        </span>
                      </div>
                    )}
                    <input
                      type="file"
                      id="fileInput"
                      name="banner"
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
                  disabled={!isFormValid() || isSubmitting}
                  className={`w-full py-2 px-4 rounded-md text-white font-medium ${
                    isFormValid() && !isSubmitting
                      ? "bg-green-600 hover:bg-green-700"
                      : "bg-gray-400 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? "Submitting..." : "Create Event"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventForm;
