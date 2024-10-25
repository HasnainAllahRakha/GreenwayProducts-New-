import React, { useState, useEffect } from "react";
import { Pencil } from "lucide-react"; // Adjust import based on your icon library

const ProfileModal = ({ user, isProfileModalOpen, setIsProfileModalOpen }) => {
  const [tempUser, setTempUser] = useState(user);
  const [editableField, setEditableField] = useState(null);

  useEffect(() => {
    // Reset tempUser to user data when modal opens or user changes
    if (isProfileModalOpen) {
      setTempUser(user);
      setEditableField(null); // Reset editable state
    }
  }, [isProfileModalOpen, user]);

  const handleFieldChange = (field, value) => {
    setTempUser((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleUpdate = () => {
    // Here you would normally update the main user state with tempUser data
    console.log("Updated data:", tempUser);
    setIsProfileModalOpen(false);
  };

  const handleCancel = () => {
    setTempUser(user); // Discard changes
    setIsProfileModalOpen(false);
  };

  return (
    isProfileModalOpen && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
          <h2 className="text-lg font-bold mb-4">User Profile</h2>
          <div className="flex flex-col gap-4">
            {[
              { label: "Username", field: "username" },
              { label: "Email", field: "email" },
              { label: "Contact", field: "contactNumber" },
              { label: "Address", field: "address" },
              { label: "Gender", field: "gender" },
              { label: "Dob", field: "dateOfBirth" },
            ].map(({ label, field }) => (
              <div key={field}>
                <label className="block text-gray-700">{label}</label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className="border rounded-md p-2 w-full"
                    value={tempUser[field] || ""}
                    readOnly={editableField !== field}
                    onChange={(e) =>
                      handleFieldChange(field, e.target.value)
                    }
                  />
                  {/* Show pencil icon only for Email, Contact, and Address fields */}
                  {["email", "contactNumber", "address"].includes(field) && (
                    <div
                      className="bg-gray-700 p-2 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-200 cursor-pointer"
                      onClick={() => setEditableField(field)}
                    >
                      <Pencil className="text-white" />
                    </div>
                  )}
                </div>
                {/* Show edit message only when field is editable */}
                {editableField === field && (
                  <small className="text-green-600">
                    Now you can edit this field.
                  </small>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-gray-500 text-white rounded-lg"
            >
              Cancel
            </button>
            <button
              onClick={handleUpdate}
              className="px-4 py-2 bg-primary text-white rounded-lg"
            >
              Update
            </button>
          </div>
        </div>
      </div>
    )
  );
};

export default ProfileModal;
