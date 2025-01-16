import React, { useState, useEffect } from "react";
import { Pencil,LogOut} from "lucide-react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Import the CSS for styling
import config from "../../../../Config/config";

const ProfileModal = ({
  user,
  isProfileModalOpen,
  setIsProfileModalOpen,
  onUpdate,
}) => {
  const [tempUser, setTempUser] = useState(user);
  const [editableField, setEditableField] = useState(null);
  const [errors, setErrors] = useState({});
  const [changedFields, setChangedFields] = useState({});
  const [isUpdating, setIsUpdating] = useState(false);
  const token = localStorage.getItem("token");
  

  useEffect(() => {
    if (isProfileModalOpen) {
      setTempUser(user);
      setEditableField(null);
      setErrors({});
      setChangedFields({});
    }
  }, [isProfileModalOpen, user]);

  const validateField = (field, value) => {
    // First, check if the field is empty
    if (!value.trim()) {
      return "This field cannot be empty";
    } // Check for forbidden special characters in all fields // Now includes angle brackets and checks for any HTML-like tags

    const forbiddenChars = /[!<>=`&%$;'[\]{}<>]/;
    if (forbiddenChars.test(value)) {
      return "Special characters like !, <, >, =, `, &, %, $, etc., are not allowed";
    } // Special validation for phone number

    if (field === "contactNumber") {
      if (value.length !== 15) {
        return "Phone number must be exactly 15 digits";
      } // Check if it contains only numbers
      if (!/^\d+$/.test(value)) {
        return "Phone number must contain only digits";
      }
    } // Email validation
    else if (field === "email") {
      // Check for basic email format and require @provider.com
      const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(value)) {
        return "Please enter a valid email address";
      } // Check specifically for @provider.com format
      if (!value.includes("@") || !value.endsWith(".com")) {
        return "Email must be in the format user@provider.com";
      }
    } // For other fields, check max length
    else if (value.length > 50) {
      return "Field cannot be more than 50 characters";
    }

    return null; // No validation errors
  };

  const handleFieldChange = (field, value) => {
    // Update the tempUser
    setTempUser((prev) => ({
      ...prev,
      [field]: value,
    }));

    // Track changed fields
    if (value !== user[field]) {
      setChangedFields((prev) => ({
        ...prev,
        [field]: true,
      }));
    } else {
      setChangedFields((prev) => {
        const newChangedFields = { ...prev };
        delete newChangedFields[field];
        return newChangedFields;
      });
    }

    // Validate and set errors
    const error = validateField(field, value);
    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  const isUpdateDisabled = () => {
    // Check if there are any changes
    const hasChanges = Object.keys(changedFields).length > 0;
    // Check if there are any errors
    const hasErrors = Object.values(errors).some((error) => error);
    // Check if any changed field is empty
    const hasEmptyFields = Object.keys(changedFields).some(
      (field) => !tempUser[field]?.trim()
    );

    return !hasChanges || hasErrors || hasEmptyFields || isUpdating;
  };

  const handleUpdate = async () => {
    try {
      setIsUpdating(true);

      // Create update payload only with changed fields
      const updateData = {};
      Object.keys(changedFields).forEach((field) => {
        updateData[field] = tempUser[field];
      });

      // Log the request details
      // console.log("Changed fields:", changedFields);
      // console.log("Request body:", updateData);
      // console.log("Request body (stringified):", JSON.stringify(updateData));

      const response = await fetch(
        `${config.baseUrl}/api/v1/admin/update/${user._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(updateData),
        }
      );

      // Log the response details
      // console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      const data = await response.json();
      // console.log("Update successful - Response data:", data);
      setIsProfileModalOpen(false);
      toast.info("🔔 Re-login for changes to take effect!", {
        className: "text-black", // Customize the styles
        bodyClassName: "flex items-center",
      });
      onUpdate();
    } catch (error) {
      console.error("Error updating profile:", error);
      setErrors((prev) => ({
        ...prev,
        submit: "Failed to update profile. Please try again.",
      }));
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    setTempUser(user);
    setIsProfileModalOpen(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    isProfileModalOpen && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md sm:max-w-sm lg:max-w-lg overflow-y-auto max-h-full">
          <h2 className="text-lg lg:text-xl font-bold mb-4 text-center">
            User Profile
          </h2>
          <div className="flex flex-col gap-4">
            {[
              { label: "Username", field: "username" },
              { label: "Email", field: "email" },
              { label: "Contact", field: "contactNumber" },
              { label: "Address", field: "address" },
              { label: "Gender", field: "gender" },
              { label: "Role", field: "role" },
              { label: "Dob", field: "dateOfBirth" },
            ].map(({ label, field }) => (
              <div key={field}>
                <label className="block text-gray-700 text-sm lg:text-base">
                  {label}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className={`border rounded-md p-2 w-full text-sm lg:text-base ${
                      !["email", "contactNumber", "address"].includes(field)
                        ? "bg-gray-100 text-gray-600 cursor-default"
                        : errors[field]
                        ? "border-red-500"
                        : changedFields[field]
                        ? "border-green-500"
                        : ""
                    }`}
                    value={
                      field === "dateOfBirth"
                        ? formatDate(tempUser[field])
                        : field === "role" && tempUser[field]
                        ? tempUser[field][0].toUpperCase() + tempUser[field].slice(1)
                        : tempUser[field] || ""
                    }
                    
                    readOnly={editableField !== field}
                    disabled={
                      !["email", "contactNumber", "address"].includes(field)
                    }
                    onChange={(e) => handleFieldChange(field, e.target.value)}
                  />
                  {["email", "contactNumber", "address"].includes(field) && (
                    <div
                      className="bg-gray-700 p-2 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-200 cursor-pointer"
                      onClick={() => setEditableField(field)}
                    >
                      <Pencil className="text-white text-sm lg:text-base" />
                    </div>
                  )}
                </div>
                {editableField === field && (
                  <small className="text-green-600 block text-xs lg:text-sm">
                    Now you can edit this field.
                  </small>
                )}
                {errors[field] && (
                  <small className="text-red-500 text-xs lg:text-sm">
                    {errors[field]}
                  </small>
                )}
              </div>
            ))}
          </div>
          {errors.submit && (
            <div className="text-red-500 mt-2 text-sm lg:text-base">
              {errors.submit}
            </div>
          )}
          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={handleCancel}
              className="px-2 py-1 lg:px-4 lg:py-2 bg-gray-500 text-white text-sm lg:text-base rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              disabled={isUpdateDisabled()}
              className={`px-2 py-1 lg:px-4 lg:py-2 text-sm lg:text-base ${
                isUpdateDisabled()
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-primary hover:bg-primary/90"
              } text-white rounded-lg`}
            >
              {isUpdating ? "Updating..." : "Update"}
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default ProfileModal;
