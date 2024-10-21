import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const Catalog = () => {
  const [email, setEmail] = useState(""); // State to hold the email input

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submission

    // Check if the email field is empty
    if (!email) {
      toast.warn("Please enter your email!"); // Display warning notification
      return; // Exit the function early if the field is empty
    }

    try {
      const response = await fetch("http://localhost:5000/api/v1/catalog/send-catalog", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }), // Send the email in the request body
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Static success message without using server response
      toast.success("Your email has been received!"); // Display success notification
      setEmail(""); // Clear the email input
    } catch (error) {
      toast.error("Failed to send the catalog. Please try again."); // Display error notification
      console.error("Error:", error);
    }
  };

  return (
    <div className="bg-white flex flex-col items-center justify-center p-4 mt-[60px] mb-[60px]">
      <ToastContainer
        position="top-center" // Set position for notifications
        autoClose={5000} // Duration for auto-close
        hideProgressBar={false} // Show progress bar
        closeOnClick
        pauseOnHover
        draggable
        pauseOnFocusLoss
      />
      <h1 className="text-[23px] text-text font-bold mb-8 text-center">
        DOWNLOAD OUR CATALOG
      </h1>

      <form onSubmit={handleSubmit} className="w-full max-w-lg flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full h-[60px] flex-grow py-3 px-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 md:w-1/2"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)} // Update email state on input change
        />

        <button
          type="submit"
          className="bg-primary border-none text-white px-6 py-3 rounded-md hover:bg-sky-500 transition-colors duration-300 sm:w-auto w-full"
        >
          SEND ME
        </button>
      </form>

      {/* Toast Container for notifications */}
      <ToastContainer
        position="top-center" // Set position for notifications
        autoClose={5000} // Duration for auto-close
        hideProgressBar={false} // Show progress bar
        closeOnClick
        pauseOnHover
        draggable
        pauseOnFocusLoss
      />
    </div>
  );
};

export default Catalog;
