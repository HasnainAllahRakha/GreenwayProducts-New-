import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast"; // Import for displaying toast notifications
import config from "../../config/config";

const UpdateSubCategoryModal = ({
	isOpen,
	subCategory,
	onClose,
	onSuccess,
}) => {
	if (!isOpen || !subCategory) return null;

	// State for image preview
	const [image, setImage] = React.useState(subCategory.image || null);

	// React Hook Form
	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		watch,
	} = useForm({
		defaultValues: {
			name: subCategory.name,
			description: subCategory.description,
		},
	});

	const token = localStorage.getItem("token");

	// Watch form fields for changes
	const watchedFields = watch(["name", "description"]);

	// Handle image removal
	const removeImage = () => setImage(null);

	// Handle image upload
	const handleImageChange = (event) => {
		const file = event.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImage({ file, url: reader.result });
			};
			reader.readAsDataURL(file);
		}
	};

	// Form submit handler
	const onSubmit = async (data) => {
		// Check for changes
		const hasChanges =
			data.name !== subCategory.name ||
			data.description !== subCategory.description ||
			image?.file;

		if (!hasChanges) {
			toast.info("No changes detected.");
			return;
		}

		try {
			const formData = new FormData();
			formData.append("name", data.name);
			formData.append("description", data.description);

			if (image?.file) formData.append("image", image.file);

			// API Call to update subcategory
			const response = await fetch(
				`${config.baseUrl}/api/v1/sub-category/${subCategory._id}`,
				{
					headers: {
						Authorization: `Bearer ${token}`,
					},
					method: "PATCH",
					body: formData,
				}
			);

			if (!response.ok) throw new Error("Failed to update subcategory");

			toast.success("Subcategory updated successfully!");
			onSuccess(); // Refresh parent data and close modal
		} catch (error) {
			console.error("Error updating subcategory:", error);
			toast.error("Error updating subcategory.");
		}
	};

	// Check if any changes are made to the form
	const hasChanges =
		watchedFields[0] !== subCategory.name ||
		watchedFields[1] !== subCategory.description ||
		image?.file;

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
			<div className="bg-gray-800 text-white p-4 rounded shadow-md max-w-xs w-full flex flex-col">
				{/* Modal Header */}
				<div className="mb-4">
					<h3 className="text-lg font-bold">Update Subcategory</h3>
				</div>

				{/* Image Upload Section */}
				<div className="mb-4">
					<h3 className="text-lg font-bold mb-2">Subcategory Image</h3>
					<div className="mb-4">
						{image ? (
							<div className="relative mb-4">
								<img
									src={image.url || subCategory.image}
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
						) : (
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
					</div>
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
								maxLength: { value: 100, message: "Max 100 characters" },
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
							rows={3}
							{...register("description", {
								required: "Description is required",
								maxLength: { value: 400, message: "Max 400 characters" },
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
							className={`px-4 py-2 ${
								hasChanges
									? "bg-blue-500 hover:bg-blue-600 text-white"
									: "bg-gray-500 text-gray-300 cursor-not-allowed"
							} rounded`}
							disabled={!hasChanges}
						>
							Update
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default UpdateSubCategoryModal;
