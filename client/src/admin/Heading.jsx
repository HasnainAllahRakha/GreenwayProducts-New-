import React, { useState, useEffect } from "react";
import { Pencil } from "lucide-react"; // For Pencil icon
import Loader from "../components/ReuseableComponents/Loader";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // Importing toastify styles

const Heading = () => {
  const BaseURL = "http://localhost:5000";
  const [heading, setHeading] = useState([]); // State for fetched heading
  const [loading, setLoading] = useState(true); // State for loader
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal
  const [newHeading, setNewHeading] = useState(""); // State for new heading input
  const [isUpdating, setIsUpdating] = useState(false); // Spinner while updating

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
    }
  };

  const updateHeading = async () => {
    const toastId = toast.loading("Updating Heading..."); // Show loading toast
    setIsUpdating(true); // Trigger spinner state

    try {
      const response = await fetch(`${BaseURL}/api/v1/heading/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ heading: newHeading }), // Updated heading
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      // Update the heading state immediately with the new heading value
      setHeading({ heading: newHeading }); // Update local state with new heading
      setIsUpdating(false); // Stop spinner

      // Update the toast notification on success
      toast.update(toastId, {
        render: "Heading updated successfully!",
        type: "success",
        isLoading: false,
        autoClose: 3000, // Auto-close after 3 seconds
      });

      setIsModalOpen(false); // Close modal on success
    } catch (error) {
      setIsUpdating(false); // Stop spinner on error
      toast.update(toastId, {
        render: "Failed to update heading. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3000, // Auto-close after 3 seconds
      });
    }
  };

  useEffect(() => {
    fetchHeading(); // Fetch heading on component mount
  }, []);

  return (
    <>
      {loading ? (
        <Loader /> // Display loader while fetching data
      ) : (
        <div className="bg-black text-white flex justify-between items-center p-4 rounded-lg mt-2">
          {/* Display fetched heading */}
          <p className="text-[20px]">{heading.heading}</p>

          {/* Pencil Icon inside button div */}
          <div
            className="bg-gray-700 p-2 rounded-lg hover:bg-primary hover:scale-110 transition-all duration-200 cursor-pointer"
            onClick={() => setIsModalOpen(true)} // Open modal on click
          >
            <Pencil className="text-white" />
          </div>
        </div>
      )}

      {/* Modal for editing the heading */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg w-[90%] max-w-[500px]">
            <h2 className="text-xl font-bold mb-4">Edit Heading</h2>
            <input
              type="text"
              value={newHeading}
              onChange={(e) => setNewHeading(e.target.value)} // Handle input change
              className="w-full p-2 border border-gray-300 rounded-lg mb-4"
              placeholder="Enter new heading"
            />
            <div className="flex justify-end space-x-2">
              <button
                className="bg-gray-500 text-white px-4 py-2 rounded-lg"
                onClick={() => setIsModalOpen(false)} // Close modal on cancel
              >
                Cancel
              </button>
              <button
                className="bg-primary text-white px-4 py-2 rounded-lg"
                onClick={updateHeading} // Call updateHeading on click
                disabled={isUpdating} // Disable button during update
              >
                {isUpdating ? (
                  <span>Updating...</span> // Show updating text during the update
                ) : (
                  <span>Update</span> // Normal text when not updating
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Heading;
