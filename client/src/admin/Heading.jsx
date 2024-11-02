import React, { useState, useEffect } from "react";
import { Pencil } from "lucide-react";
import Loader from "../components/ReuseableComponents/LoaderAdmin";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { fetchUserPermissions } from "../redux/reducers/userRoleSlice";
import { useSelector } from "react-redux";


const Heading = () => {
  const BaseURL = "https://greenway-backend.onrender.com";
  const [heading, setHeading] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newHeading, setNewHeading] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [serverError, setServerError] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);
  const token = localStorage.getItem('token');

  const fetchHeading = async () => {
    try {
      const response = await fetch(`${BaseURL}/api/v1/heading`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",

        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setHeading(json.message);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch heading:", error);
      setLoading(false);
      setServerError(true);
    }
  };

  const updateHeading = async () => {
    const toastId = toast.loading("Updating Heading...");
    setIsUpdating(true);

    try {
      const response = await fetch(`${BaseURL}/api/v1/heading/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ heading: newHeading }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setHeading({ heading: newHeading });
      setIsUpdating(false);

      toast.update(toastId, {
        render: "Heading updated successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000,
      });

      setIsModalOpen(false);
    } catch (error) {
      setIsUpdating(false);
      toast.update(toastId, {
        render: "Failed to update heading. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  };

  useEffect(() => {
    fetchUserPermissions();
    fetchHeading();
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setNewHeading(value);

    if (!value.trim()) {
      setErrorMessage("This field cannot be empty.");
      setIsInvalid(true);
    } else if (/[<>=`&%$;'[\]{}<>]/.test(value)) {
      setErrorMessage(
        "Special characters like <, >, =, `, &, %, $, etc., are not allowed."
      );
      setIsInvalid(true);
    } else if (value.length > 255) {
      setErrorMessage("Please don't enter more than 255 characters.");
      setIsInvalid(true);
    } else {
      setErrorMessage("");
      setIsInvalid(false);
    }
  };

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <div className="bg-grey text-white flex justify-between items-center p-4 rounded-lg mt-2 large:w-[1200px] medium:w-[800px] small:w-[600px] verySmall:w-[500px] extremeSmall:w-[300px] mx-auto">
          {/* ALERT Label */}
          <div className="flex-shrink-0 bg-gray-700 p-2 rounded-lg font-bold mr-4">
            ALERT
          </div>

          <div className="marquee-container overflow-hidden whitespace-nowrap flex-1 mr-4">
            <div className="marquee inline-block w-full">
              {serverError ? (
                <div className="bg-black text-red-500 font-bold">
                  "Network issue / error 505"
                </div>
              ) : (
                heading?.heading || "No data available"
              )}
            </div>
          </div>

          <div className="flex-shrink-0">
            <div
              className="bg-gray-700 p-2 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-200 cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <Pencil className="text-white" />
            </div>
          </div>
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg w-[90%] max-w-[500px]">
            <h2 className="text-xl font-bold mb-4">Edit Heading</h2>
            <input
              type="text"
              value={newHeading}
              onChange={handleInputChange}
              className="w-full p-2 border border-gray-300 rounded-lg mb-2"
              placeholder="Enter new heading"
            />
            {errorMessage && (
              <p className="text-red-500 text-sm mb-2">{errorMessage}</p>
            )}
            <div className="flex justify-end space-x-2">
              <button
                className="bg-gray-500 text-white px-4 py-2 rounded-lg"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </button>
              {permissions.role === "superAdmin" && (
              <button
                className={`px-4 py-2 rounded-lg ${
                  !newHeading ||
                  newHeading.length > 255 ||
                  isInvalid ||
                  isUpdating
                    ? "bg-gray-300 text-gray-600 cursor-not-allowed"
                    : "bg-primary text-white"
                }`}
                onClick={updateHeading}
                disabled={
                  !newHeading ||
                  newHeading.length > 255 ||
                  isInvalid ||
                  isUpdating
                }
              >
                {isUpdating ? <span>Updating...</span> : <span>Update</span>}
              </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Heading;
