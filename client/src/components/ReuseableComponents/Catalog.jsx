import React, { useState } from "react";
import { toast } from "react-toastify"; // Import toastify
import "react-toastify/dist/ReactToastify.css"; // Import toastify styles

const Catalog = () => {
  const [email, setEmail] = useState(""); // State to hold the email input

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent the default form submission

    // Check if email is empty
    if (!email) {
      toast.error("Please enter a valid email address!"); // Show error if email is empty
      return; // Stop execution if email is not provided
    }

    // Display the loading toast
    const toastId = toast.loading("Sending Please Wait..."); 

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

      const json = await response.json(); // Get the JSON response
      setEmail(""); // Clear the email input
      toast.update(toastId, {
        render: "Catalog sent successfully to your email!",
        type: "success",
        isLoading: false,
        autoClose: 3000, // Auto-close after 3 seconds
      });
    } catch (error) {
      toast.update(toastId, {
        render: "Failed to send the catalog. Please try again.",
        type: "error",
        isLoading: false,
        autoClose: 3000, // Auto-close after 3 seconds
      });
      console.error("Error:", error); // Log error to the console
    }
  };

  return (
    <div className="bg-white flex flex-col items-center justify-center p-4 mt-[60px] mb-[60px]">
      <h1 className="text-[23px] text-text font-bold mb-8 text-center">
        DOWNLOAD OUR CATALOG
      </h1>

      <form onSubmit={handleSubmit} className="w-full max-w-lg flex flex-col sm:flex-row gap-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full h-[60px] flex-grow py-3 px-2 border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 md:w-1/2"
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
    </div>
  );
};

export default Catalog;
