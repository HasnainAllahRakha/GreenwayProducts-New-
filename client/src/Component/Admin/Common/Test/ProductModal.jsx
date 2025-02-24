import React, { useState, useCallback, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import ColorPicker from "./ColorPicker";
import { useDispatch, useSelector } from "react-redux"; // Import these hooks
import { fetchCategories } from "../../../../Redux/reducers/categorySlice"; // Adjust the path as needed
import "react-toastify/dist/ReactToastify.css";
import { ImageIcon, Plus, Trash2Icon } from "lucide-react";
import config from "../../../../Config/config";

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
        `${config.baseUrl}/api/v1/sub-category/by-category-id/${id}`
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
      //console.log("Data is ",data);

      // Append other form data
      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // Append colors
      formData.append("colors", JSON.stringify(selectedColors));

      // Conditionally append subCategory only if selected
      if (selectedSubCategoryId) {
        formData.append("subCategory", selectedSubCategoryId);
      }

      // Append images
      images.forEach((img) => formData.append("images", img.file));

      //console.log("Form data is",formData)
      try {
        const response = await fetch(
          `${config.baseUrl}/api/v1/product/create`,
          {
            method: "POST",
            body: formData,
            headers: {
              Authorization: `Bearer ${token}`, // Pass Bearer token
            },
          }
        );

        // Check if response is not ok and extract error message
        if (!response.ok) {
          const errorData = await response.json(); // Parse response body
          throw new Error(errorData.message || "An error occurred");
        }

        const responseData = await response.json(); // Handle successful response
        console.log(responseData);
        toast.success(responseData.message);
        onAddProduct();
        resetForm();
        onClose();
      } catch (error) {
        // Display backend error message
        toast.error(error.message || "Something went wrong");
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
      images.length === 0
      // ||
      // !selectedSubCategoryId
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
                      <div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex  items-center justify-center gap-2 hover:border-blue-500 transition-colors duration-200">
                        <span className="text-sm text-blue-400 flex-col justify-center items-center">
                          <Plus />{" "}
                        </span>
                        <div className="flex flex-col ">
                          <span className="text-sm text-blue-400">
                            {`Format: (JPG, JPEG , PNG) 
												`}
                          </span>
                          <span className="text-sm text-blue-400">
                            {` 
													Size:     (3 MB) 
													`}
                          </span>
                          <span className="text-sm text-blue-400">
                            {`
													Dimension:(1000 x 1500)px.`}
                          </span>
                        </div>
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
                  {/* {selectedSubCategoryId === "" && (
										<span className="text-red-500 text-sm">Required</span>
									)} */}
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
                  <textarea
                    {...register("description", {
                      required: "Description is required",
                      minLength: 1,
                      maxLength: 400,
                    })}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                  />
                  {errors.description && (
                    <span className="text-red-500 text-sm">
                      {errors.description.message}
                    </span>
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
                  {
                    name: "productCode",
                    label: "Product Code",
                    validation: { minLength: 1, maxLength: 15 },
                  },
                  {
                    name: "brand",
                    label: "Brand",
                    validation: { minLength: 1, maxLength: 50 },
                  },
                  {
                    name: "material",
                    label: "Material",
                    validation: { minLength: 1, maxLength: 50 },
                  },
                  {
                    name: "packageQuantity",
                    label: "Package Quantity",
                    type: "number",
                    validation: { min: 1, max: 1000 },
                  },
                  {
                    name: "dimension",
                    label: "Product Dimensions",
                    validation: { minLength: 1, maxLength: 100 },
                  },
                  {
                    name: "specialFeature",
                    label: "Special Feature",
                    validation: { minLength: 1, maxLength: 50 },
                  },
                  {
                    name: "recommendedSurface",
                    label: "Recommended Surface",
                    validation: { minLength: 1, maxLength: 50 },
                  },
                  {
                    name: "recommendedUsage",
                    label: "Recommended Usage",
                    validation: { minLength: 1, maxLength: 250 },
                  },
                ].map(({ name, label, type = "text", validation }) => (
                  <div key={name} className="mb-4">
                    <label className="block text-sm mb-2">{label}</label>
                    <input
                      type={type}
                      {...register(name, {
                        required: true,
                        ...validation,
                        validate: (value) => {
                          if (type === "number") {
                            return !isNaN(value) || "Must be a number";
                          }
                          return true;
                        },
                      })}
                      className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                      autoComplete="off"
                    />
                    {errors[name] && (
                      <span className="text-red-500 text-sm">
                        {errors[name]?.type === "required" && "Required"}
                        {errors[name]?.type === "minLength" &&
                          `Must be at least ${validation.minLength} characters`}
                        {errors[name]?.type === "maxLength" &&
                          `Must be less than ${validation.maxLength} characters`}
                        {errors[name]?.type === "min" &&
                          `Must be greater than or equal to ${validation.min}`}
                        {errors[name]?.type === "max" &&
                          `Must be less than or equal to ${validation.max}`}
                        {errors[name]?.type === "validate" &&
                          errors[name].message}
                      </span>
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
