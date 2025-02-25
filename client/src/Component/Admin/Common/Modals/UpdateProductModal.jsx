import React, { useState, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import {
  fetchCategories,
  fetchCategoryById,
} from "../../../../Redux/reducers/categorySlice";
import { fetchSubCategoryById } from "../../../../Redux/reducers/subCategorySlice";
import { toast } from "react-toastify";
import { ImageIcon, Plus } from "lucide-react";
import ColorPicker from "../Test/ColorPicker";
import config from "../../../../Config/config";
import { Loader } from "lucide-react";
import ProductImage from "./ProductImage";

const MAX_IMAGES = 3;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

const UpdateProductModal = ({
  isOpen,
  onClose,
  productData: initialProductData,
  onUpdate,
}) => {
  const dispatch = useDispatch();
  const [formChanges, setFormChanges] = useState({
    firstForm: false,
    secondForm: false,
  });
  const categories = useSelector((state) => state.category.categories);
  const [subCategories, setSubCategories] = useState([]);
  const [selectedColors, setSelectedColors] = useState([]);
  const [currentCategoryId, setCurrentCategoryId] = useState(null);
  const [currentSubCategoryId, setCurrentSubCategoryId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [productData, setProductData] = useState(initialProductData);
  const [error, setError] = useState(null);
  const [existingImages, setExistingImages] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
  const [pendingUploads, setPendingUploads] = useState(new Map());
  const [subCategory, setSubCategory] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);
  const [initialColors, setInitialColors] = useState([]);
  const token = localStorage.getItem("token");

  // Redux state: You may want to use Redux for subCategory data (or use local state)
  const { subCategoryData, loading } = useSelector(
    (state) => state.subCategory
  );
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    getValues,
  } = useForm();

  const formValues = watch();
  console.log("Product Data", initialProductData);
  useEffect(() => {
    if (isOpen) {
      dispatch(fetchCategories());
    }
  }, [isOpen, dispatch]);
  useEffect(() => {
    if (productData) {
      // Parse initial colors and store them in state
      try {
        const parsedColors = JSON.parse(productData.colors[0]) || [];
        setInitialColors(parsedColors);
        setSelectedColors(parsedColors); // Also set the selectedColors initially
      } catch (error) {
        console.error("Error parsing initial colors:", error);
        setInitialColors([]);
        setSelectedColors([]); // Fallback to empty array if error
      }

      // Set other form values like category, subcategory, etc. here
    }
  }, [productData]);
  // Initialize form data and fetch subcategories when productData changes
  useEffect(() => {
    const initializeFormData = async () => {
      if (productData) {
        // Set basic form fields
        setExistingImages(productData.images || []);
        Object.entries({
          name: productData.name || "",
          productCode: productData.productCode || "",
          description: productData.description || "",
          material: productData.material || "",
          packageQuantity: productData.packageQuantity || 0,
          brand: productData.brand || "",
          dimension: productData.dimension || "",
          specialFeature: productData.specialFeature || "",
          recommendedSurface: productData.recommendedSurface || "",
          recommendedUsage: productData.recommendedUsage || "",
        }).forEach(([key, value]) => setValue(key, value));

        // Set colors
        try {
          const parsedColors = JSON.parse(productData.colors[0]) || [];
          setSelectedColors(parsedColors);
        } catch (error) {
          console.error("Error parsing colors:", error);
          setSelectedColors([]);
        }

        // Handle category and subcategory
        if (productData.category?._id) {
          const categoryId = productData.category._id;
          setCurrentCategoryId(categoryId);
          setValue("category", categoryId);

          try {
            // Fetch subcategories for the category
            const response = await fetch(
              `${config.baseUrl}/api/v1/sub-category/by-category-id/${categoryId}`
            );
            const data = await response.json();

            if (data.success) {
              setSubCategories(data.data);

              // Set subcategory if it exists
              if (productData.subCategory?._id) {
                const subCategoryId = productData.subCategory._id;
                setCurrentSubCategoryId(subCategoryId);
                setValue("subCategory", subCategoryId);
              }
            }
          } catch (error) {
            console.error("Error fetching subcategories:", error);
            toast.error(`${error}`);
          }
        }
      }
    };

    initializeFormData();
  }, [productData, setValue]);
  useEffect(() => {
    const formValues = getValues();
    const firstFormFields = ["category", "subCategory", "name", "description"];
    const secondFormFields = [
      "productCode",
      "brand",
      "material",
      "packageQuantity",
      "dimension",
      "specialFeature",
      "recommendedSurface",
      "recommendedUsage",
    ];

    let firstFormChanged = false;
    let secondFormChanged = false;

    // Check first form fields
    firstFormFields.forEach((field) => {
      if (
        field === "category" &&
        formValues[field] !== productData.category?._id
      ) {
        firstFormChanged = true;
      } else if (
        field === "subCategory" &&
        formValues[field] &&
        formValues[field] !== productData.subCategory?._id
      ) {
        firstFormChanged = true;
      } else if (formValues[field] !== productData[field]) {
        firstFormChanged = true;
      }
    });

    // Check colors
    const currentColorsString = JSON.stringify(selectedColors);
    const originalColorsString = productData.colors?.[0] || "[]";
    if (currentColorsString !== originalColorsString) {
      firstFormChanged = true;
    }

    // Check images
    if (JSON.stringify(existingImages) !== JSON.stringify(productData.images)) {
      firstFormChanged = true;
    }

    // Check second form fields
    secondFormFields.forEach((field) => {
      if (formValues[field] !== productData[field]) {
        secondFormChanged = true;
      }
    });

    setFormChanges({
      firstForm: firstFormChanged,
      secondForm: secondFormChanged,
    });

    // Set overall changes state
    setHasChanges(firstFormChanged || secondFormChanged);
  }, [formValues, productData, selectedColors, existingImages]);
  useEffect(() => {
    const formValues = getValues();
    const hasAnyChanges = Object.entries(formValues).some(([key, value]) => {
      // Skip empty string values for subCategory
      if (key === "subCategory" && value === "") {
        return false;
      }

      // Handle color comparison
      if (key === "colors") {
        const currentColorsString = JSON.stringify(selectedColors);
        const originalColorsString = productData.colors?.[0] || "[]";
        return currentColorsString !== originalColorsString;
      }

      // For category and subCategory, compare with the ID from the nested object
      if (key === "category") {
        return value !== productData.category?._id;
      }
      if (key === "subCategory") {
        return value !== productData.subCategory?._id;
      }

      return value !== productData[key];
    });

    setHasChanges(hasAnyChanges);
  }, [formValues, productData, selectedColors]);

  const fetchProductData = useCallback(async () => {
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/product/${initialProductData._id}`
      );
      const data = await response.json();

      if (response.ok && data.success) {
        const product = data.data;

        // Update only the images while preserving other form state
        setExistingImages(product.images || []);

        // Update productData but preserve category and subcategory
        setProductData((prevData) => ({
          ...prevData,
          images: product.images || [],
        }));
      } else {
        toast.error(`${error}`);
      }
    } catch (error) {
      toast.error(
        "An error occurred while fetching product data: " + error.message
      );
    }
  }, [initialProductData._id]);

  const validateImage = (file) => {
    if (!file) return "Please select an image";
    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      return "Invalid file type. Please upload JPEG, PNG, or WebP images";
    }
    if (file.size > MAX_IMAGE_SIZE) {
      return "Image size should be less than 5MB";
    }
    return null;
  };
  const checkForChanges = (data) => {
    // Transform colors into the required format for comparison
    const formattedColors = [JSON.stringify(selectedColors)];
    const formValues = {
      ...data,
      colors: formattedColors,
    };

    // Check each field for changes
    let hasChanges = false;

    // Check category changes
    if (formValues.category !== productData.category?._id) {
      hasChanges = true;
    }

    // Check subcategory changes
    if (
      formValues.subCategory &&
      formValues.subCategory !== productData.subCategory?._id
    ) {
      hasChanges = true;
    }

    // Check colors changes
    const currentColorsString = formValues.colors[0];
    const originalColorsString = productData.colors?.[0] || "[]";
    if (currentColorsString !== originalColorsString) {
      hasChanges = true;
    }

    // Check other fields
    const fieldsToCheck = [
      "name",
      "productCode",
      "description",
      "material",
      "packageQuantity",
      "brand",
      "dimension",
      "specialFeature",
      "recommendedSurface",
      "recommendedUsage",
    ];

    for (const field of fieldsToCheck) {
      if (formValues[field] !== productData[field]) {
        hasChanges = true;
      }
    }

    // Check image changes
    if (JSON.stringify(existingImages) !== JSON.stringify(productData.images)) {
      hasChanges = true;
    }

    return hasChanges;
  };

  const handleImageChange = useCallback(
    async (e) => {
      const files = Array.from(e.target.files || []);
      const remainingSlots = MAX_IMAGES - existingImages.length;

      if (files.length > remainingSlots) {
        toast.error(`You can only upload ${remainingSlots} more image(s)`);
        return;
      }

      // Store current form values before upload
      const currentFormValues = getValues();

      for (const file of files) {
        const error = validateImage(file);
        if (error) {
          toast.error(error);
          continue;
        }

        const formData = new FormData();
        formData.append("images", file);

        try {
          const response = await fetch(
            `${config.baseUrl}/api/v1/product/change-image/${productData._id}`,
            {
              method: "PATCH",
              body: formData,
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          if (!response.ok) throw new Error("Failed to upload image");

          const result = await response.json();

          // Update images while preserving form state
          await fetchProductData();

          // Restore form values after upload
          Object.entries(currentFormValues).forEach(([key, value]) => {
            setValue(key, value);
          });
        } catch (error) {
          toast.error(error.message || "Failed to upload image");
        }
      }
    },
    [existingImages.length, productData._id, getValues, setValue]
  );

  const removeImage = async (imagePath) => {
    if (existingImages.length === 1) {
      toast.error("At least one image is required");
      return; // Prevent deletion
    }
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/product/image/${productData._id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ imagePath: imagePath.trim() }),
        }
      );

      if (!response.ok) throw new Error("Failed to delete image");
      setExistingImages((prevImages) =>
        prevImages.filter((img) => img !== imagePath)
      );
      toast.success("Image removed successfully!");
      fetchProductData();
    } catch (error) {
      toast.error(error.message || "Failed to remove image");
    }
  };
  const handleCategoryChange = async (e) => {
    const selectedId = e.target.value;
    setCurrentCategoryId(selectedId);
    setValue("category", selectedId);
    setCurrentSubCategoryId(null);
    setValue("subCategory", "");

    if (selectedId) {
      setIsLoading(true);
      try {
        const response = await fetch(
          `${config.baseUrl}/api/v1/sub-category/by-category-id/${selectedId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        const data = await response.json();

        if (data.success) {
          setSubCategories(data.data);
        } else {
          toast.error(`${error}`);
        }
      } catch (error) {
        console.error("Error fetching subcategories:", error);
        toast.error(`${error}`);
      } finally {
        setIsLoading(false);
      }
    } else {
      setSubCategories([]);
    }
  };

  const handleSubCategoryChange = (e) => {
    const selectedId = e.target.value;
    setCurrentSubCategoryId(selectedId);
    setValue("subCategory", selectedId);
  };

  const handleFirstModalSubmit = async (data) => {
    if (existingImages.length === 0) {
      toast.error("At least one image is required");
      return;
    }

    setIsSecondModalOpen(true);
  };
  // Update the handleSecondModalSubmit function
  const getChangedFields = (initialData, newData) => {
    const changedFields = {};

    Object.entries(newData).forEach(([key, value]) => {
      if (key === "subCategory") {
        const initialSubCategoryId = initialData.subCategory?._id || "";
        const newSubCategoryValue = value || "";

        // Include only if `subCategory` is actually different
        if (initialSubCategoryId !== newSubCategoryValue) {
          changedFields[key] = newSubCategoryValue;
        }
        return;
      }

      if (key === "colors") {
        const currentColorsString = value[0];
        const originalColorsString = initialData.colors?.[0] || "[]";
        if (currentColorsString !== originalColorsString) {
          changedFields[key] = value;
        }
        return;
      }

      if (key === "category") {
        if (value !== initialData.category?._id) {
          changedFields[key] = value;
        }
        return;
      }

      // For all other fields
      if (value !== initialData[key]) {
        changedFields[key] = value;
      }
    });

    return changedFields;
  };

  const handleSecondModalSubmit = async (data) => {
    try {
      setIsLoading(true);

      // Transform colors into the required format
      const formattedColors = [JSON.stringify(selectedColors)];

      // Prepare form values
      const formValues = {
        ...data,
        colors: formattedColors,
      };

      // Detect changes
      const changedData = getChangedFields(productData, formValues);

      // Check for image changes
      if (
        existingImages.length &&
        JSON.stringify(existingImages) !== JSON.stringify(productData.images)
      ) {
        changedData.images = existingImages;
      }

      // If no changes are detected
      if (Object.keys(changedData).length === 0) {
        toast.info("No changes detected");
        setIsLoading(false);
        return;
      }

      // API call for updating the product
      const response = await fetch(
        `${config.baseUrl}/api/v1/product/update/${productData._id}`,
        {
          method: "PATCH",
          body: JSON.stringify(changedData),
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to update product");

      const result = await response.json();

      if (onUpdate) {
        onUpdate(result.data);
      }

      onClose();
    } catch (err) {
      toast.error(err.message || "Failed to update product");
      setError(err.message || "Failed to update product");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {!isSecondModalOpen ? (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
            {/* Image Upload Section */}
            <div className="w-full md:w-1/3 mb-4 mr-5">
              <div className="sticky top-0">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <ImageIcon className="w-5 h-5" />
                  Product Images
                </h3>
                <div className="space-y-4">
                  {/* Existing Images */}
                  {existingImages.map((image) => (
                    <ProductImage
                      key={image} // Unique key based on the image source
                      src={image}
                      onRemove={removeImage}
                      path={image}
                    />
                  ))}

                  {/* Upload Input */}
                  {existingImages.length < MAX_IMAGES && (
                    <label className="cursor-pointer block">
                      <div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-blue-500 transition-colors duration-200">
                        <div className="flex justify-center items-center">
                          <span className="text-sm text-blue-400 flex-col justify-center items-center">
                            <Plus />{" "}
                          </span>
                          <div className="flex flex-col ">
                            <span className="text-sm text-blue-400">
                              {`Format: JPG, JPEG , PNG`}
                            </span>
                            <span className="text-sm text-blue-400">
                              {` Size: 3 MB `}
                            </span>
                            <span className="text-sm text-blue-400">
                              {`Dimension: 1000 x 1500 px.`}
                            </span>
                          </div>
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
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="flex-grow mt-4 max-h-96 overflow-y-auto">
              <form onSubmit={handleSubmit(handleFirstModalSubmit)}>
                <div className="mb-4">
                  <label className="block text-sm mb-2">Category</label>
                  <select
                    {...register("category", { required: true })}
                    onChange={handleCategoryChange}
                    value={currentCategoryId || ""}
                    className={`w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200 ${
                      errors.category ? "border-red-500" : ""
                    }`}
                  >
                    <option value="">Select a category</option>
                    {categories.map((cat) => (
                      <option key={cat._id} value={cat._id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Subcategory Select */}
                <div className="mb-4">
                  <label className="block text-sm mb-2">Subcategory</label>
                  <select
                    {...register("subCategory")}
                    onChange={handleSubCategoryChange}
                    value={currentSubCategoryId || ""}
                    className={`w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200 ${
                      errors.subCategory ? "border-red-500" : ""
                    }`}
                  >
                    <option value="">Select a subcategory</option>
                    {subCategories.map((sub) => (
                      <option key={sub._id} value={sub._id}>
                        {sub.name}
                      </option>
                    ))}
                  </select>
                  {isLoading && (
                    <div className="mt-2 flex items-center text-sm text-gray-400">
                      <Loader className="animate-spin mr-2" size={16} />
                      Loading subcategories...
                    </div>
                  )}
                </div>

                {/* Product Name */}
                <div className="mb-4">
                  <label className="block mb-2">Product Name:</label>
                  <input
                    {...register("name", { required: true })}
                    className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
                  />
                  {errors.name && (
                    <span className="text-red-500">Required</span>
                  )}
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="block mb-2">Description:</label>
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
                    onClick={onClose}
                    className="flex-1 p-2 text-white bg-gray-600 rounded hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 p-2 text-white rounded transition-colors duration-200 focus:outline-none focus:ring-2 bg-blue-500 hover:bg-blue-600 focus:ring-blue-500"
                  >
                    Next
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    <label className="block mb-2">{label}:</label>
                    <input
                      type={type}
                      {...register(name, {
                        required: `${label} is required`,
                        ...validation,
                      })}
                      className={`w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200`}
                      autoComplete="off"
                    />
                    {errors[name] && (
                      <span className="text-red-500 text-sm">
                        {errors[name].type === "required" &&
                          errors[name].message}
                        {errors[name].type === "minLength" &&
                          `${label} must be at least ${validation.minLength} characters`}
                        {errors[name].type === "maxLength" &&
                          `${label} must be less than ${validation.maxLength} characters`}
                        {errors[name].type === "min" &&
                          `${label} must be at least ${validation.min}`}
                        {errors[name].type === "max" &&
                          `${label} must not exceed ${validation.max}`}
                      </span>
                    )}
                  </div>
                ))}
              </div>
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
                  disabled={!formChanges.firstForm && !formChanges.secondForm}
                  className={`px-4 py-2 text-white rounded transition-colors duration-200 focus:outline-none focus:ring-2 ${
                    !formChanges.firstForm && !formChanges.secondForm
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-gray-600 cursor-not-allowed"
                  }`}
                >
                  Update Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default UpdateProductModal;
