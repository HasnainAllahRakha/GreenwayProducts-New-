import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addCategory } from "../../redux/reducers/categorySlice";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";

const AddCategory = ({ isOpen, onClose, onAddCategory }) => {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null); // State to store the uploaded image

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage({ file, url: imageUrl }); // Store both the file and the preview URL
    }
  };

  const removeImage = () => {
    setImage(null); // Clear the image state
  };

  const onSubmit = async (data) => {
    if (!image) {
      console.error("Image is required");
      return;
    }

    const categoryData = {
      name: data.name,
      description: data.description,
      image: image.file,
    };

    try {
      await dispatch(addCategory(categoryData)).unwrap();
      toast.success("Category added successfully!"); // Display success message
      reset(); // Reset form after successful submission
      removeImage(); // Clear image preview
      onAddCategory(); // Notify parent to refresh category list
      onClose(); // Close the modal
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error("Failed to add category."); // Display error message
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
      <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
        {/* Image Upload Section */}
        <div className="flex-none w-full md:w-1/4 md:mr-4">
          <h3 className="text-lg font-bold mb-4">Category Image</h3>

          {/* Image Preview */}
          <div className="mb-4">
            {image && (
              <div className="relative mb-4">
                <img
                  src={image.url}
                  alt="Category"
                  className="w-full h-24 object-cover rounded-lg border-2 border-gray-600"
                />
                <button
                  onClick={removeImage}
                  className="absolute top-1 right-1 bg-white text-black rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600"
                >
                  -
                </button>
              </div>
            )}
          </div>

          {/* Upload Button */}
          {!image && (
            <label className="cursor-pointer block">
              <div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center hover:border-blue-500">
                <span className="text-3xl text-blue-400">+</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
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
            {/* Category Name */}
            <div className="mb-4">
              <label htmlFor="name" className="block mb-2">
                Name:
              </label>
              <input
                type="text"
                id="name"
                className="w-full p-2 bg-gray-700 rounded border border-gray-600"
                {...register("name", {
                  required: "Name is required",
                  maxLength: 28,
                })}
              />
              {errors.name && (
                <span className="text-red-500 text-sm">
                  {errors.name.message}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="mb-4">
              <label htmlFor="description" className="block mb-2">
                Description:
              </label>
              <textarea
                id="description"
                className="w-full p-2 bg-gray-700 rounded border border-gray-600"
                {...register("description", {
                  required: "Description is required",
                  maxLength: 80,
                })}
              />
              {errors.description && (
                <span className="text-red-500 text-sm">
                  {errors.description.message}
                </span>
              )}
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-500 text-white rounded"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-500 text-white rounded"
              >
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddCategory;
