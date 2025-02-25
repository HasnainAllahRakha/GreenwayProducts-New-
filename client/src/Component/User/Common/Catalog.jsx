import React, { useState } from "react";
import { toast } from "react-toastify"; // Import toastify
import "react-toastify/dist/ReactToastify.css"; // Import toastify styles
import { catalogUrl } from "../../../Urls";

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
      const response = await fetch(catalogUrl, {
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
    <div className="flex flex-col items-center justify-center isolate_container space-y-6 bg-background">
      <h1 className="text-center heading font-black">DOWNLOAD OUR CATALOG</h1>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-2xl flex flex-col sm:flex-row gap-4"
      >
        <input
          type="email"
          placeholder="Email"
          className="w-full inputfield flex-grow border border-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 md:w-1/2 placeholder-black" // Add placeholder-black class
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button
          type="submit"
          className="button-gradient border-none button text-white px-6 rounded-md sm:w-auto w-full buttontext hover:reverse-button-gradient transition-all duration-300"
        >
          SEND ME
        </button>
      </form>
    </div>
  );
};

export default Catalog;
