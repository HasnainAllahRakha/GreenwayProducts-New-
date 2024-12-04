import React, { useState } from "react";
import { useForm } from "react-hook-form";
import config from "../../config/config";

const UpdateSubcategory = ({
	onClose,
	categoryName,
	initialData,
	onSuccess,
}) => {
	const [image, setImage] = useState(
		initialData?.image ? { url: initialData.image } : null
	);
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState(null);

	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm({
		defaultValues: {
			name: initialData?.name || "",
			description: initialData?.description || "",
		},
	});

	const handleImageChange = (event) => {
		const file = event.target.files[0];
		if (file) {
			const url = URL.createObjectURL(file);
			setImage({ file, url });
		}
	};

	const removeImage = () => {
		setImage(null);
	};

	const onSubmit = async (data) => {
		try {
			setIsLoading(true);
			setError(null);

			const formData = new FormData();
			formData.append("name", data.name);
			formData.append("description", data.description);

			if (image?.file) {
				formData.append("image", image.file);
			}

			const response = await fetch(
				`${config.baseUrl}/api/v1/sub-category/${initialData._id}`,
				{
					method: "PUT",
					body: formData,
				}
			);

			const result = await response.json();

			if (result.success) {
				onSuccess?.(result.data);
				onClose();
			} else {
				setError(result.message || "Failed to update subcategory");
			}
		} catch (err) {
			setError("An error occurred while updating");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50 z-50">
			<div className="bg-gray-800 text-white p-4 rounded shadow-md max-w-xs w-full flex flex-col">
				{/* Category Info Section */}
				<div className="mb-4">
					<h3 className="text-lg font-bold mb-2">
						Update Subcategory for: {categoryName}
					</h3>
				</div>

				{/* Error Message */}
				{error && (
					<div className="mb-4 p-2 bg-red-500/10 border border-red-500 rounded text-red-500 text-sm">
						{error}
					</div>
				)}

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
									type="button"
									onClick={removeImage}
									className="absolute top-1 right-1 bg-white text-black rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors"
								>
									×
								</button>
							</div>
						)}
					</div>

					{/* Upload Button */}
					{!image && (
						<label className="cursor-pointer block">
							<div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center hover:border-blue-500 transition-colors">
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

				{/* Category Display */}
				<div className="mb-4">
					<label className="block mb-2 font-medium">Category:</label>
					<input
						type="text"
						className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
						value={categoryName}
						readOnly
					/>
				</div>

				{/* Form Section */}
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
					{/* Subcategory Name */}
					<div>
						<label htmlFor="name" className="block mb-2 font-medium">
							Name:
						</label>
						<input
							type="text"
							id="name"
							className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500"
							{...register("name", {
								required: "Name is required",
								maxLength: {
									value: 100,
									message: "Name must be less than 100 characters",
								},
							})}
							disabled={isLoading}
						/>
						{errors.name && (
							<span className="text-red-500 text-sm mt-1 block">
								{errors.name.message}
							</span>
						)}
					</div>

					{/* Description */}
					<div>
						<label htmlFor="description" className="block mb-2 font-medium">
							Description:
						</label>
						<textarea
							id="description"
							className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:outline-none focus:border-blue-500 resize-none"
							rows={4}
							{...register("description", {
								required: "Description is required",
								maxLength: {
									value: 400,
									message: "Description must be less than 400 characters",
								},
							})}
							disabled={isLoading}
						/>
						{errors.description && (
							<span className="text-red-500 text-sm mt-1 block">
								{errors.description.message}
							</span>
						)}
					</div>

					{/* Buttons */}
					<div className="flex justify-end gap-2 pt-4">
						<button
							type="button"
							onClick={onClose}
							className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition-colors disabled:opacity-50"
							disabled={isLoading}
						>
							Cancel
						</button>
						<button
							type="submit"
							className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center gap-2"
							disabled={isLoading}
						>
							{isLoading ? (
								<>
									<svg
										className="animate-spin h-4 w-4 text-white"
										xmlns="http://www.w3.org/2000/svg"
										fill="none"
										viewBox="0 0 24 24"
									>
										<circle
											className="opacity-25"
											cx="12"
											cy="12"
											r="10"
											stroke="currentColor"
											strokeWidth="4"
										></circle>
										<path
											className="opacity-75"
											fill="currentColor"
											d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
										></path>
									</svg>
									Updating...
								</>
							) : (
								"Update"
							)}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
};

export default UpdateSubcategory;
