import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { addSubCategory } from "../../redux/reducers/subCategorySlice";
import { fetchCategories } from "../../redux/reducers/categorySlice";

const AddSubCategory = ({ isOpen, onClose, categoryId, categoryName }) => {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const { categories, loading, error } = useSelector((state) => state.category);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const removeImage = () => {
    setImage(null); // Clear the image state
  };
  useEffect(() => {
    if (categoryId) {
      setSelectedCategoryId(categoryId);
    }
    dispatch(fetchCategories());
  }, [dispatch, categoryId]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage({ file, url: imageUrl });
      // Log the image file for debugging
      console.log("Image file selected:", file);
    }
  };

  const onSubmit = async (data) => {
    // Debug logging
    console.log("Form submission started");
    console.log("Form data:", data);
    console.log("Selected category:", selectedCategoryId);
    console.log("Image:", image);

    if (!image?.file) {
      toast.error("Image is required.");
      return;
    }

    if (!selectedCategoryId) {
      toast.error("Category selection is required.");
      return;
    }

    const formData = new FormData();

    // Add all form fields with debug logging
    formData.append("name", data.name);
    formData.append("description", data.description);
    formData.append("category", selectedCategoryId);
    formData.append("image", image.file);

    // Debug: Log FormData contents
    for (let [key, value] of formData.entries()) {
      console.log(`FormData entry - ${key}:`, value);
    }

    try {
      const actionResult = await dispatch(addSubCategory(formData)).unwrap();
      console.log("API Response:", actionResult); // Debug log

      if (actionResult) {
        toast.success("Subcategory added successfully!");
        reset();
        setImage(null);
        setSelectedCategoryId("");
        onClose();
      }
    } catch (error) {
      console.error("Error adding subcategory:", error);
      toast.error(error.message || "Failed to add subcategory.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
      <div className="bg-gray-800 text-white p-4 rounded shadow-md max-w-xs w-full flex flex-col">
        {/* Category Info Section */}
        <div className="mb-4">
          <h3 className="text-lg font-bold mb-2">
            Subcategory for: {categoryName}
          </h3>
        </div>

        {/* Image Upload Section */}
        <div className="mb-4">
          <h3 className="text-lg font-bold mb-2">Subcategory Image</h3>

          {/* Image Preview */}
          <div className="mb-4">
            {image && (
              <div className="relative mb-4">
                <img
                  src={image.url}
                  alt="Subcategory"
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

        {/* Category Selection Dropdown */}
        <div className="mb-4">
          <label htmlFor="category" className="block mb-2">
            Select Category:
          </label>
          <input
            id="category"
            type="text"
            className="w-full p-2 bg-gray-700 rounded border border-gray-600"
            value={
              selectedCategoryId
                ? categories.find(
                    (category) => category._id === selectedCategoryId
                  )?.name
                : "Choose a category"
            }
            readOnly // Makes the input field read-only
          />
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Subcategory Name */}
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
  );
};

export default AddSubCategory;
