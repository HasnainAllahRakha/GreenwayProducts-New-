import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import config from "../../../../Config/config";
import { Trash2Icon,Plus } from "lucide-react";
const AddBlog = ({ isOpen, onClose, onAddBlog }) => {
  const [image, setImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  // Parse user from localStorage
  const user = JSON.parse(localStorage.getItem("user"));
  const author = user ? user._id : null;
  const GWT_Token = localStorage.getItem("GWT_Token");

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    setError(null); // Clear any previous errors
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }
      const imageUrl = URL.createObjectURL(file);
      setImage({ file, url: imageUrl });
    }
  };

  const removeImage = () => {
    setImage(null);
  };

  const handleClose = () => {
    reset();
    removeImage();
    setError(null);
    setIsLoading(false);
    onClose();
  };

  const onSubmit = async (data) => {
    try {
      setError(null);
      setIsLoading(true);

      if (!image) {
        setError("Please upload an image for your blog");
        toast.error("Please upload an image for your blog");
        setIsLoading(false);
        return;
      }

      if (!author || !GWT_Token) {
        setError("Please log in to create a blog post");
        toast.error("Please log in to create a blog post");
        setIsLoading(false);
        return;
      }

      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("content", data.content);
      formData.append("image", image.file);
      formData.append("author", author);

      const response = await fetch(`${config.baseUrl}/api/v1/blog/create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GWT_Token}`,
        },
        body: formData,
      });

      const responseData = await response.json();

      if (responseData.status === true) {
        console.log("Blog added now on toastify");
        toast.success(
          responseData.message || "Blog post created successfully! 🎉"
        );
        console.log("Blog added after on toastify");
        reset();
        removeImage();
        handleClose();
        onAddBlog();
      } else {
        throw new Error(responseData.message || "Failed to create blog post");
      }
    } catch (error) {
      console.error("Error creating blog post:", error);
      setError(error.message || "Failed to create blog post");
      toast.error(
        error.message || "Failed to create blog post. Please try again later."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div>
      <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
        <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
          {/* Error Display */}
          {error && (
            <div className="absolute top-4 left-4 right-4 bg-red-500 text-white px-4 py-2 rounded">
              {error}
            </div>
          )}

          {/* Image Upload Section */}
          <div className="flex-none w-full md:w-1/4 md:mr-4">
            <h3 className="text-lg font-bold mb-4">Blog Image</h3>

            <div className="mb-4">
              {image && (
                <div className="relative mb-4">
                  <img
                    src={image.url}
                    alt="Blog"
                    className="w-full h-24 object-cover rounded-lg border-2 border-gray-600"
                  />
                  <button
                    type="button"
                    onClick={removeImage}
                    disabled={isLoading}
                    className="absolute top-2 right-2 bg-gray-800 text-gray-400 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors shadow-md"
                  >
                    <Trash2Icon className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}
            </div>

            {!image && (
              <label
                className={`cursor-pointer block ${
                  isLoading ? "opacity-50 pointer-events-none" : ""
                }`}
              >
                <div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center hover:border-blue-500">
                  <div className="flex justify-center items-center">
                    <span className="text-sm text-blue-400 flex-col justify-center items-center">
                      <Plus />{" "}
                    </span>
                    <div className="flex flex-col ">
                      <span className="text-sm text-blue-400">
                        {`Format: JPG, JPEG , PNG 
												`}
                      </span>
                      <span className="text-sm text-blue-400">
                        {` 
													Size:     3 MB 
													`}
                      </span>
                      <span className="text-sm text-blue-400">
                        {`
													Dimension:1000 x 1500 px.`}
                      </span>
                    </div>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    disabled={isLoading}
                    className="hidden"
                  />
                </div>
              </label>
            )}
            {!image && (
              <p className="text-red-500 text-sm mt-2">An image is required</p>
            )}
          </div>

          {/* Form Section */}
          <div className="flex-grow">
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-4">
                <label htmlFor="title" className="block mb-2">
                  Title
                </label>
                <input
                  type="text"
                  id="title"
                  disabled={isLoading}
                  className="w-full p-2 bg-gray-700 rounded border border-gray-600 disabled:opacity-50"
                  {...register("title", {
                    required: "Title is required",
                    maxLength: {
                      value: 100,
                      message: "Title must be less than 28 characters",
                    },
                  })}
                />
                {errors.title && (
                  <span className="text-red-500 text-sm">
                    {errors.title.message}
                  </span>
                )}
              </div>

              <div className="mb-4">
                <label htmlFor="content" className="block mb-2">
                  Content
                </label>
                <textarea
                  id="content"
                  disabled={isLoading}
                  className="w-full p-2 bg-gray-700 rounded border border-gray-600 h-48 disabled:opacity-50"
                  {...register("content", {
                    required: "Content is required",
                    minLength: {
                      value: 50,
                      message: "Content must be at least 50 characters long",
                    },
                    pattern: {
                      value: /^[a-zA-Z0-9\s.,?!'"()]*$/,
                      message:
                        "Content must not contain special characters other than punctuation",
                    },
                  })}
                />
                {errors.content && (
                  <span className="text-red-500 text-sm">
                    {errors.content.message}
                  </span>
                )}
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={isLoading}
                  className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 flex items-center"
                >
                  {isLoading ? (
                    <>
                      <svg
                        className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      Creating Blog...
                    </>
                  ) : (
                    "Add Blog"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddBlog;
