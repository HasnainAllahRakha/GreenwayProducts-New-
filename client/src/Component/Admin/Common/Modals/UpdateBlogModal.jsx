import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Trash2Icon,Plus } from "lucide-react";
import config from "../../../../Config/config";
import { toast } from "react-toastify";

const UpdateBlogModal = ({ isOpen, onClose, blogData, fetchBlog }) => {
  // Track form errors separately for immediate feedback
  const [formErrors, setFormErrors] = useState({
    title: "",
    content: "",
    image: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const token = localStorage.getItem("token");

  // Initialize image with full URL
  const [image, setImage] = useState(
    blogData?.image
      ? {
          url: config.baseUrl + blogData.image,
          originalPath: blogData.image,
        }
      : null
  );

  const [originalImage] = useState(
    blogData?.image
      ? {
          url: config.baseUrl + blogData.image,
          originalPath: blogData.image,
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
      title: blogData?.title || "",
      content: blogData?.content || "",
    },
    mode: "onChange",
  });

  // Watch form values for changes
  const currentTitle = watch("title");
  const currentContent = watch("content");

  // Validate special characters
  const containsSpecialChars = (text) => {
    const specialCharsRegex = /[<>=`%$;'[\]{}<>]/;
    return specialCharsRegex.test(text);
  };

  // Validate fields and update errors in real time
  useEffect(() => {
    const newErrors = { ...formErrors };

    // Title validation
    if (!currentTitle || currentTitle.trim() === "") {
      newErrors.title = "Title cannot be empty";
    } else if (currentTitle.length > 28) {
      newErrors.title = "Title cannot exceed 28 characters";
    } else if (containsSpecialChars(currentTitle)) {
      newErrors.title = "Title contains invalid characters";
    } else {
      newErrors.title = "";
    }

    // Content validation
    if (!currentContent || currentContent.trim() === "") {
      newErrors.content = "Content cannot be empty";
    } else if (currentContent.length < 50) {
      newErrors.content = `Content must be at least 50 characters (currently ${currentContent.length})`;
    } else if (containsSpecialChars(currentContent)) {
      newErrors.content = "Content contains invalid characters";
    } else {
      newErrors.content = "";
    }

    // Image validation
    if (!image?.url) {
      newErrors.image = "Blog image is required";
    } else {
      newErrors.image = "";
    }

    setFormErrors(newErrors);
  }, [currentTitle, currentContent, image]);

  // Function to check if form has valid changes
  const hasValidChanges = () => {
    // Check if image has changed
    const imageChanged = image?.originalPath !== originalImage?.originalPath;

    // Check if title or content has changed
    const titleChanged = currentTitle !== blogData?.title;
    const contentChanged = currentContent !== blogData?.content;

    // Validation rules
    const isContentValid =
      currentContent?.length >= 50 &&
      currentContent?.length <= 5000 &&
      !containsSpecialChars(currentContent);
    const isTitleValid =
      currentTitle?.length > 0 &&
      currentTitle?.length <= 28 &&
      !containsSpecialChars(currentTitle);
    const hasImage = !!image?.url;

    return (
      (imageChanged || titleChanged || contentChanged) &&
      isContentValid &&
      isTitleValid &&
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

      // Send title and content as JSON data
      const contentResponse = await fetch(
        `${config.baseUrl}/api/v1/blog/${blogData._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ title: data.title, content: data.content }),
        }
      );

      if (!contentResponse.ok) {
        throw new Error("Failed to update blog content");
      }

      // If there is a new image file, send it in a separate request
      if (image.file) {
        const formData = new FormData();
        formData.append("image", image.file);

        const imageResponse = await fetch(
          `${config.baseUrl}/api/v1/blog/change-image/${blogData._id}`,
          {
            method: "PATCH",
            body: formData,
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!imageResponse.ok) {
          throw new Error("Failed to update blog image");
        }
      }

      // If both requests succeed
      toast.success("Blog updated successfully!");
      fetchBlog();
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
          <h2 className="text-2xl font-semibold text-white">Update Blog</h2>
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
              Blog Image
            </h3>

            <div className="mb-4">
              {image?.url ? (
                <div className="relative">
                  <img
                    src={image.url}
                    alt="Blog"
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
                  Title
                </label>
                <input
                  {...register("title")}
                  className={`w-full px-4 py-2 border rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    formErrors.title ? "border-red-500" : "border-gray-700"
                  }`}
                />
                {formErrors.title && (
                  <p className="mt-1 text-sm text-red-500">
                    {formErrors.title}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Content
                </label>
                <textarea
                  {...register("content")}
                  rows={4}
                  className={`w-full px-4 py-2 border rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                    formErrors.content ? "border-red-500" : "border-gray-700"
                  }`}
                />
                {formErrors.content && (
                  <p className="mt-1 text-sm text-red-500">
                    {formErrors.content}
                  </p>
                )}
                <p className="mt-1 text-sm text-gray-400">
                  {currentContent?.length || 0}/5000 characters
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
                  {isSubmitting ? "Updating..." : "Update Blog"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateBlogModal;
