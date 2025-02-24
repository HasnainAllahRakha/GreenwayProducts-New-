import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Trash2Icon,Plus } from "lucide-react";
import config from "../../../../Config/config";
import { toast } from "react-toastify";

const UpdateCategory = ({ isOpen, onClose, categoryData, fetchCategory }) => {
  const [formErrors, setFormErrors] = useState({
    name: "",
    description: "",
    image: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const token = localStorage.getItem("token");

  const [image, setImage] = useState(
    categoryData?.image
      ? {
          url: categoryData.image,
          originalPath: categoryData.image,
        }
      : null
  );

  const [originalImage] = useState(
    categoryData?.image
      ? {
          url: categoryData.image,
          originalPath: categoryData.image,
        }
      : null
  );

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      name: categoryData?.name || "",
      description: categoryData?.description || "",
    },
    mode: "onChange",
  });

  const currentName = watch("name");
  const currentDescription = watch("description");

  const containsSpecialChars = (text) => {
    const specialCharsRegex = /[<>=`%$;'[\]{}<>]/;
    return specialCharsRegex.test(text);
  };

  useEffect(() => {
    const newErrors = { ...formErrors };

    // Name validation
    if (!currentName || currentName.trim() === "") {
      newErrors.name = "Name cannot be empty";
    } else if (currentName.length > 50) {
      newErrors.name = "Name cannot exceed 50 characters";
    } else if (containsSpecialChars(currentName)) {
      newErrors.name = "Name contains invalid characters";
    } else {
      newErrors.name = "";
    }

    // Description validation
    if (!currentDescription || currentDescription.trim() === "") {
      newErrors.description = "Description cannot be empty";
    } else if (currentDescription.length < 1) {
      newErrors.description = `Description must be at least 1 characters (currently ${currentDescription.length})`;
    } else if (containsSpecialChars(currentDescription)) {
      newErrors.description = "Description contains invalid characters";
    } else {
      newErrors.description = "";
    }

    // Image validation
    if (!image?.url) {
      newErrors.image = "Category image is required";
    } else {
      newErrors.image = "";
    }

    setFormErrors(newErrors);
  }, [currentName, currentDescription, image]);

  const hasValidChanges = () => {
    const imageChanged = image?.originalPath !== originalImage?.originalPath;
    const nameChanged = currentName !== categoryData?.name;
    const descriptionChanged = currentDescription !== categoryData?.description;

    const isDescriptionValid =
      currentDescription?.length >= 1 &&
      currentDescription?.length <= 500 &&
      !containsSpecialChars(currentDescription);
    const isNameValid =
      currentName?.length > 0 &&
      currentName?.length <= 28 &&
      !containsSpecialChars(currentName);
    const hasImage = !!image?.url;

    return (
      (imageChanged || nameChanged || descriptionChanged) &&
      isDescriptionValid &&
      isNameValid &&
      hasImage
    );
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImage({
        url: URL.createObjectURL(file),
        file,
        originalPath: null,
      });
    }
  };

  const removeImage = () => {
    setImage(null);
  };

  const onSubmit = async (data) => {
    if (!hasValidChanges()) return;

    try {
      setIsSubmitting(true);

      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("description", data.description);
      if (image.file) {
        formData.append("image", image.file);
      }

      const response = await fetch(
        `${config.baseUrl}/api/v1/category/update/${categoryData._id}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update category");
      }

      toast.success("Category updated successfully!");
      fetchCategory();
      onClose();
    } catch (error) {
      console.error("Update failed:", error);
      toast.error(`${error}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
      <div className="bg-gray-900 p-6 rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-white">Update Category</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-200"
          >
            x
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Image Upload Section */}
          <div className="w-full md:w-1/3">
            <h3 className="text-lg font-semibold mb-4 text-gray-300">
              Category Image
            </h3>

            <div className="mb-4">
              {image?.url ? (
                <div className="relative">
                  <img
                    src={image.url}
                    alt="Category"
                    className="w-full h-48 object-cover rounded-lg border-2 border-gray-700"
                  />
                  <button
                    onClick={removeImage}
                    className="absolute top-2 right-2 bg-gray-800 text-gray-400 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors shadow-md"
                  >
                    <Trash2Icon className="w-4 h-4 text-white" />
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer block">
                  <div className="w-full h-48 border-2 border-dashed border-gray-600 rounded-lg flex flex-col items-center justify-center hover:border-blue-500 transition-colors">
                    <div className="flex  justify-center items-center">
                      <span className="text-sm text-blue-400 flex-col justify-center items-center">
                        <Plus />{" "}
                      </span>
                      <div className="flex flex-col ">
                        <span className="text-sm text-blue-400">
                          {`Format: (JPG, JPEG , PNG)`}
                        </span>
                        <span className="text-sm text-blue-400">
                          {` Size:     (3 MB) `}
                        </span>
                        <span className="text-sm text-blue-400">
                          {`Dimension:(1000 x 1500)px.`}
                        </span>
                      </div>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageChange}
                      className="hidden"
                    />
                  </div>
                </label>
              )}
              {formErrors.image && (
                <p className="mt-1 text-sm text-red-500">{formErrors.image}</p>
              )}
            </div>
          </div>

          {/* Form Section */}
          <div className="flex-1">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Name
                </label>
                <input
                  {...register("name")}
                  className={`w-full px-4 py-2 border rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    formErrors.name ? "border-red-500" : "border-gray-700"
                  }`}
                />
                {formErrors.name && (
                  <p className="mt-1 text-sm text-red-500">{formErrors.name}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Description
                </label>
                <textarea
                  {...register("description")}
                  rows={4}
                  className={`w-full px-4 py-2 border rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    formErrors.description
                      ? "border-red-500"
                      : "border-gray-700"
                  }`}
                />
                {formErrors.description && (
                  <p className="mt-1 text-sm text-red-500">
                    {formErrors.description}
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-400">
                  {currentDescription?.length || 0}/500 characters
                </p>
              </div>

              <div className="flex justify-end gap-4">
                <button
                  type="button"
                  onClick={onClose}
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!hasValidChanges() || isSubmitting}
                  className={`px-4 py-2 text-sm font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    hasValidChanges() && !isSubmitting
                      ? "bg-blue-600 hover:bg-blue-700"
                      : "bg-gray-600 cursor-not-allowed"
                  }`}
                >
                  {isSubmitting ? "Updating..." : "Update Category"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateCategory;
