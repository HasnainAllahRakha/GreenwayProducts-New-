import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addCategory } from "../../redux/reducers/categorySlice";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { Trash2Icon } from "lucide-react";

const AddCategory = ({ isOpen, onClose, onAddCategory }) => {
	const dispatch = useDispatch();
	const [image, setImage] = useState(null); // State to store the uploaded image
	const [formErrors, setFormErrors] = useState({
		name: "",
		description: "",
		image: "",
	});
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
		watch,
	} = useForm();

	const currentName = watch("name");
	const currentDescription = watch("description");
	useEffect(() => {
		const newErrors = { ...formErrors };

		// Name validation
		if (!currentName || currentName.trim() === "") {
			newErrors.name = "Name cannot be empty";
		} else if (currentName.length > 28) {
			newErrors.name = "Name cannot exceed 28 characters";
		} else if (containsSpecialChars(currentName)) {
			newErrors.name = "Name contains invalid characters";
		} else {
			newErrors.name = "";
		}

		// Description validation
		if (!currentDescription || currentDescription.trim() === "") {
			newErrors.description = "Description cannot be empty";
		} else if (currentDescription.length < 10) {
			newErrors.description = `Description must be at least 10 characters (currently ${currentDescription.length})`;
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
		const nameChanged = currentName !== categoryData?.name;
		const descriptionChanged = currentDescription !== categoryData?.description;

		const isDescriptionValid =
			currentDescription?.length >= 10 &&
			currentDescription?.length <= 500 &&
			!containsSpecialChars(currentDescription);
		const isNameValid =
			currentName?.length > 0 &&
			currentName?.length <= 28 &&
			!containsSpecialChars(currentName);
		const containsSpecialChars = (text) => {
			const specialCharsRegex = /[<>=`%$;'[\]{}<>]/;
			return specialCharsRegex.test(text);
		};
		return (
			(nameChanged || descriptionChanged) && isDescriptionValid && isNameValid
		);
	};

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
									className="absolute top-2 right-2 bg-gray-800 text-gray-400 rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-500 hover:text-white transition-colors shadow-md"
								>
									<Trash2Icon className="w-4 h-4  text-red-800 hover:text-white" />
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

						{/* Description */}
						<div className="mb-4">
							<label className="block text-sm font-medium text-gray-400 mb-2">
								Description
							</label>
							<textarea
								{...register("description")}
								rows={4}
								className={`w-full px-4 py-2 border rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
									formErrors.description ? "border-red-500" : "border-gray-700"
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
