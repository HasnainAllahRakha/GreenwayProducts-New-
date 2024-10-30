import React, { useState, useCallback, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import ColorPicker from "./ColorPicker";
import { useDispatch, useSelector } from "react-redux"; // Import these hooks
import { fetchCategories } from "../../redux/reducers/categorySlice"; // Adjust the path as needed
import "react-toastify/dist/ReactToastify.css";
import { ImageIcon } from "lucide-react";
import { Trash2Icon } from "lucide-react";

const MAX_IMAGES = 3;

const ProductModal = ({ isOpen, onClose, onAddProduct }) => {
  const [categoryId, setCategoryId] = useState(null);
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(null);
  const dispatch = useDispatch();
  const categories = useSelector((state) => state.category.categories);
  const [images, setImages] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
  const [subCategories, setSubCategories] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const token = localStorage.getItem("token");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();

  const formValues = watch();

  useEffect(() => {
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
    setSelectedSubCategoryId(null);
  }, [reset]);

  const handleFirstModalSubmit = useCallback(() => {
    if (images.length > 0) {
      setIsSecondModalOpen(true);
    }
  }, [images.length]);

  const handleCategoryChange = (e) => {
    const selectedId = e.target.value;
    if (!selectedId) {
      console.error("Selected category ID is null or undefined.");
      return;
    }
    setCategoryId(selectedId);
    fetchSubCategories(selectedId);
  };

  const fetchSubCategories = async (id) => {
    setLoading(true);
    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/sub-category/by-category-id/${id}`
      );
      const data = await response.json();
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
      const formData = new FormData();
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });
      formData.append("colors", JSON.stringify(selectedColors));
      formData.append("subCategory", selectedSubCategoryId);

      images.forEach((img) => formData.append("images", img.file));

      try {
        const response = await fetch(
          "http://localhost:5000/api/v1/product/create",
          {
            method: "POST",
            body: formData,
            headers: {
              Authorization: `Bearer ${token}`, // Pass Bearer token
            },
          }
        );
        if (!response.ok) throw new Error("Network response was not ok");

        toast.success("Product added successfully!");
        onAddProduct();
        resetForm();
        onClose();
      } catch (error) {
        toast.error("Failed to add product. Please try again.");
      }
    },
    [images, selectedColors, selectedSubCategoryId, resetForm, onClose]
  );

  const isNextButtonDisabled = useMemo(() => {
    return (
      !formValues.category ||
      !formValues.name ||
      !formValues.description ||
      selectedColors.length === 0 ||
      images.length === 0 ||
      !selectedSubCategoryId
    );
  }, [
    formValues.category,
    formValues.name,
    formValues.description,
    selectedColors.length,
    images.length,
    selectedSubCategoryId,
  ]);
  const handleCancel = () => {
    resetForm();
    onClose();
  };
  if (!isOpen) return null;

  return (
    <>
      {!isSecondModalOpen ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
            {/* Image Upload Section - Made Sticky */}
            <div className="w-full md:w-1/3 mb-4 md:mr-5">
              <div className="sticky top-0">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Product Images
                </h3>
                <div className="space-y-4">
                  {/* Image Preview */}
                  {images.map((image, index) => (
                    <div key={index} className="relative">
                      <img
                        src={image.url}
                        alt={`Product ${index + 1}`}
                        className="w-full h-24 object-cover rounded-lg border-2 border-gray-600"
                      />
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-black bg-opacity-50 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600 transition-colors duration-200"
                      >
                        <Trash2Icon className="w-4 h-4 text-white" />
                      </button>
                    </div>
                  ))}

                  {/* Upload Button */}
                  {images.length < MAX_IMAGES && (
                    <label className="cursor-pointer block">
                      <div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-blue-500 transition-colors duration-200">
                        <div className="w-6 h-6 text-blue-400">+</div>
                        <span className="text-sm text-blue-400">Add Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          multiple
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
              </div>
            </div>

            {/* Form Section - Made Scrollable */}
            <div className="flex-grow mt-4 max-h-96 overflow-y-auto">
              <form onSubmit={handleSubmit(handleFirstModalSubmit)}>
                {/* Category Select */}
                <div className="mb-4">
                  <label className="block text-sm mb-2">Category</label>
                  <select
                    {...register("category", { required: true })}
                    onChange={handleCategoryChange}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category._id} value={category._id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <span className="text-red-500 text-sm">Required</span>
                  )}
                </div>

                {/* Subcategory Select */}
                <div className="mb-4">
                  <label className="block text-sm mb-2">Subcategory</label>
                  <select
                    value={selectedSubCategoryId}
                    onChange={(e) => setSelectedSubCategoryId(e.target.value)}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                    disabled={!subCategories.length}
                  >
                    <option value="">Select a subcategory</option>
                    {subCategories.map((sub) => (
                      <option key={sub._id} value={sub._id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                  {selectedSubCategoryId === "" && (
                    <span className="text-red-500 text-sm">Required</span>
                  )}
                </div>

                {/* Product Name */}
                <div className="mb-4">
                  <label className="block text-sm mb-2">Product Name</label>
                  <input
                    {...register("name", { required: true })}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                  />
                  {errors.name && (
                    <span className="text-red-500 text-sm">Required</span>
                  )}
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="block text-sm mb-2">Description</label>
                  <textarea
                    {...register("description", { required: true })}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                    rows={4}
                  />
                  {errors.description && (
                    <span className="text-red-500 text-sm">Required</span>
                  )}
                </div>

                {/* Color Picker */}
                <ColorPicker
                  selectedColors={selectedColors}
                  setSelectedColors={setSelectedColors}
                />

                {/* Buttons Container */}
                <div className="flex gap-4 mt-6">
                  <button
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 p-2 text-white bg-gray-600 rounded hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isNextButtonDisabled}
                    className={`flex-1 p-2 text-white rounded transition-colors duration-200 focus:outline-none focus:ring-2 ${
                      isNextButtonDisabled
                        ? "bg-gray-500 cursor-not-allowed"
                        : "bg-blue-500 hover:bg-blue-600 focus:ring-blue-500"
                    }`}
                  >
                    {isNextButtonDisabled ? "Please Fill All Fields" : "Next"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      ) : (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full">
            <form onSubmit={handleSubmit(handleSecondModalSubmit)}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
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
                  { name: "dimension", label: "Product Dimensions" },
                  { name: "specialFeature", label: "Special Feature" },
                  { name: "recommendedSurface", label: "Recommended Surface" },
                  { name: "recommendedUsage", label: "Recommended Usage" },
                ].map(({ name, label, type = "text" }) => (
                  <div key={name} className="mb-4">
                    <label className="block text-sm mb-2">{label}</label>
                    <input
                      type={type}
                      {...register(name, { required: true })}
                      className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                      autoComplete="off"
                    />
                    {errors[name] && (
                      <span className="text-red-500 text-sm">Required</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Buttons - Fixed at Bottom */}
              <div className="flex justify-end gap-4 mt-6">
                <button
                  type="button"
                  onClick={() => setIsSecondModalOpen(false)}
                  className="flex-1 p-2 text-white bg-gray-600 rounded hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 p-2 text-white bg-blue-500 hover:bg-blue-600 rounded transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
