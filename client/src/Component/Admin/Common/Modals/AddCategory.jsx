import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addCategory } from "../../../../Redux/reducers/categorySlice";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { Trash2Icon, Plus } from "lucide-react";

const AddCategory = ({ isOpen, onClose, onAddCategory }) => {
  const dispatch = useDispatch();
  const [image, setImage] = useState(null);
  const [submitErrors, setSubmitErrors] = useState({});

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm();

  const currentName = watch("name");
  const currentDescription = watch("description");

  const containsSpecialChars = (text) => {
    const specialCharsRegex = /[<>=`%$;'[\]{}<>]/;
    return specialCharsRegex.test(text);
  };

  const validateForm = (data) => {
    const errors = {};

    // Name validation
    if (!data.name || data.name.trim() === "") {
      errors.name = "Name cannot be empty";
    } else if (data.name.length > 28) {
      errors.name = "Name cannot exceed 28 characters";
    } else if (containsSpecialChars(data.name)) {
      errors.name = "Name contains invalid characters";
    }

    // Description validation
    if (!data.description || data.description.trim() === "") {
      errors.description = "Description cannot be empty";
    } else if (data.description.length < 1) {
      errors.description = `Description must be at least 1 characters (currently ${data.description.length})`;
    } else if (containsSpecialChars(data.description)) {
      errors.description = "Description contains invalid characters";
    }

    // Image validation
    if (!image?.url) {
      errors.image = "Category image is required";
    }

    return errors;
  };

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage({ file, url: imageUrl });
      setSubmitErrors((prev) => ({ ...prev, image: "" }));
    }
  };

  const removeImage = () => {
    setImage(null);
  };

  const onSubmit = async (data) => {
    const validationErrors = validateForm(data);

    if (Object.keys(validationErrors).length > 0) {
      setSubmitErrors(validationErrors);
      return;
    }

    const categoryData = {
      name: data.name,
      description: data.description,
      image: image.file,
    };

    try {
      await dispatch(addCategory(categoryData)).unwrap();
      toast.success("Category added successfully!");
      reset();
      removeImage();
      setSubmitErrors({});
      onAddCategory();
      onClose();
    } catch (error) {
      console.error("Error adding category:", error);
      toast.error(`${error}`);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
      <div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
        {/* Image Upload Section */}
        <div className="flex-none w-full md:w-1/4 md:mr-4">
          <h3 className="text-lg font-bold mb-4">Category Image</h3>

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
                  className="absolute top-2 right-2 bg-gray-800 text-gray-400 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors shadow-md"
                >
                  <Trash2Icon className="w-4 h-4 text-red-800 hover:text-white" />
                </button>
              </div>
            )}
          </div>

          {!image && (
            <label className="cursor-pointer block">
              <div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center hover:border-blue-500">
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
                  className="hidden"
                />
              </div>
            </label>
          )}
          {submitErrors.image && (
            <p className="text-red-500 text-sm mt-2">{submitErrors.image}</p>
          )}
        </div>

        {/* Form Section */}
        <div className="flex-grow">
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Category Name */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Name
              </label>
              <input
                {...register("name")}
                className={`w-full px-4 py-2 border rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  submitErrors.name ? "border-red-500" : "border-gray-700"
                }`}
              />
              {submitErrors.name && (
                <p className="mt-1 text-sm text-red-500">{submitErrors.name}</p>
              )}
            </div>

            {/* Description */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-400 mb-2">
                Description
              </label>
              <textarea
                {...register("description")}
                rows={4}
                className={`w-full px-4 py-2 border rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  submitErrors.description
                    ? "border-red-500"
                    : "border-gray-700"
                }`}
              />
              {submitErrors.description && (
                <p className="mt-1 text-sm text-red-500">
                  {submitErrors.description}
                </p>
              )}
              <p className="mt-1 text-sm text-gray-400">
                {currentDescription?.length || 0}/80 characters
              </p>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 disabled:opacity-50"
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
