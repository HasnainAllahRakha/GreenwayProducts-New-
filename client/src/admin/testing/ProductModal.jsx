import React, { useState, useCallback, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import ColorPicker from "./ColorPicker";
import { useDispatch, useSelector } from "react-redux"; // Import these hooks
import { fetchCategories } from "../../redux/reducers/categorySlice"; // Adjust the path as needed
import "react-toastify/dist/ReactToastify.css";

const MAX_IMAGES = 3;

const ProductModal = ({ isOpen, onClose }) => {
  const [categoryId, setCategoryId] = useState(null);
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.category.categories); // Adjust according to your state structure
  const [images, setImages] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
  const [subCategories, setSubCategories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const formValues = watch();
  useEffect(() => {
    console.log("The categories u fetched", categories);
    if (isOpen) {
      dispatch(fetchCategories());
    }
  }, [isOpen, dispatch]);
  const handleImageChange = useCallback(
    (e) => {
      const file = e.target.files?.[0];
      if (file && images.length < MAX_IMAGES) {
        setImages((prev) => [
          ...prev,
          {
            url: URL.createObjectURL(file),
            file,
          },
        ]);
      }
    },
    [images.length]
  );

  const removeImage = useCallback((index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const resetForm = useCallback(() => {
    reset();
    setSelectedColors([]);
    setImages([]);
    setIsSecondModalOpen(false);
  }, [reset]);

  const handleFirstModalSubmit = useCallback(() => {
    if (images.length > 0) {
      setIsSecondModalOpen(true);
    }
  }, [images.length]);
  const handleCategoryChange = (e) => {
    const selectedId = e.target.value; // Get the selected category ID
    if (!selectedId) {
        console.error("Selected category ID is null or undefined.");
        return; // Exit early if no category is selected
    }
    setCategoryId(selectedId); // Update the state with the selected ID
    fetchSubCategories(selectedId); // Fetch subcategories for the selected ID
};

  const fetchSubCategories = async (id) => {
    setLoading(true);
    try {
      console.log(`Fetching subcategories for category ID: ${id}`); // Log the category ID
      const response = await fetch(
        `http://localhost:5000/api/v1/sub-category/by-category-id/${id}`
      );
      const data = await response.json();
      console.log(data);
      if (data.success) {
        setSubCategories(data.data);
      } else {
        setError("Failed to fetch subcategories");
      }
    } catch (err) {
      setError("An error occurred: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSecondModalSubmit = useCallback(
    async (data) => {
      console.log(data);
      const formData = new FormData();

      // Append form data
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append("color", JSON.stringify(selectedColors));

      // Append images
      images.forEach((img) => formData.append("images", img.file));

      try {
        const response = await fetch("http://localhost:5000/api/v1/products", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) throw new Error("Network response was not ok");

        toast.success("Product added successfully!");
        resetForm();
        onClose();
      } catch (error) {
        toast.error("Failed to add product. Please try again.");
        console.error("Error:", error);
      }
    },
    [images, selectedColors, resetForm, onClose]
  );

  const isNextButtonDisabled = useMemo(() => {
    return (
      !formValues.category ||
      !formValues.productName ||
      !formValues.description ||
      selectedColors.length === 0 ||
      images.length === 0
    );
  }, [
    formValues.category,
    formValues.productName,
    formValues.description,
    selectedColors.length,
    images.length,
  ]);

  if (!isOpen) return null;

  return (
    <>
      {!isSecondModalOpen ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
            {/* Image Upload Section */}
            <div className="flex-none w-full md:w-1/4 md:mr-4">
              <h3 className="text-lg font-bold mb-4">Product Images</h3>

              {/* Image Preview */}
              <div className="flex flex-col gap-4 mb-4">
                {images.map((image, index) => (
                  <div key={index} className="relative">
                    <img
                      src={image.url}
                      alt={`Product ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border-2 border-gray-600"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute top-1 right-1 bg-white text-black rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600"
                    >
                      -
                    </button>
                  </div>
                ))}
              </div>

              {/* Upload Button */}
              {images.length < MAX_IMAGES && (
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
              {images.length === 0 && (
                <p className="text-red-500 text-sm mt-2">
                  At least one image is required
                </p>
              )}
            </div>

            {/* Form Section */}
            <div className="flex-grow">
              <form onSubmit={handleSubmit(handleFirstModalSubmit)}>
                {/* Category Select */}
                <div className="mb-4">
                  <label className="block mb-2">Category:</label>
                  <select
                    {...register("category", { required: true })}
                    onChange={handleCategoryChange} // Set onChange handler
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600"
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <span className="text-red-500">Required</span>
                  )}
                  {loading && <p>Loading subcategories...</p>}
                  {error && <p className="text-red-500">{error}</p>}
                  <ul>
                    {subCategories.map((sub) => (
                      <li key={sub._id}>{sub.name}</li>
                    ))}
                  </ul>
                </div>
                {/* Product Name */}
                <div className="mb-4">
                  <label className="block mb-2">Product Name:</label>
                  <input
                    type="text"
                    {...register("productName", { required: true })}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600"
                    autoComplete="off"
                  />
                  {errors.productName && (
                    <span className="text-red-500">Required</span>
                  )}
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="block mb-2">Description:</label>
                  <textarea
                    {...register("description", { required: true })}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600"
                    autoComplete="off"
                  />
                  {errors.description && (
                    <span className="text-red-500">Required</span>
                  )}
                </div>

                {/* Color Picker */}
                <div className="mb-4">
                  <label className="block mb-2">Colors:</label>
                  <ColorPicker
                    selectedColors={selectedColors}
                    setSelectedColors={setSelectedColors}
                  />
                  {selectedColors.length === 0 && (
                    <span className="text-red-500">
                      Select at least one color
                    </span>
                  )}
                </div>

                {/* Buttons */}
                <div className="flex justify-end gap-2">
                  <button
                    s
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isNextButtonDisabled}
                    className={`px-4 py-2 rounded ${
                      isNextButtonDisabled
                        ? "bg-blue-300 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    Next
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full">
            <form onSubmit={handleSubmit(handleSecondModalSubmit)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Additional Fields */}
                {[
                  { name: "productCode", label: "Product Code" },
                  { name: "brand", label: "Brand" },
                  { name: "material", label: "Material" },
                  {
                    name: "packageQuantity",
                    label: "Package Quantity",
                    type: "number",
                  },
                  { name: "productDimensions", label: "Product Dimensions" },
                  { name: "specialFeature", label: "Special Feature" },
                  { name: "recommendedSurface", label: "Recommended Surface" },
                  { name: "recommendedUsage", label: "Recommended Usage" },
                ].map(({ name, label, type = "text" }) => (
                  <div key={name} className="mb-4">
                    <label className="block mb-2">{label}:</label>
                    <input
                      type={type}
                      {...register(name, { required: true })}
                      className="w-full p-2 bg-gray-700 rounded border border-gray-600"
                      autoComplete="off"
                    />
                    {errors[name] && (
                      <span className="text-red-500">Required</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setIsSecondModalOpen(false)}
                  className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                >
                  Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductModal;
