import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import config from "../../config/config";
import { Trash2Icon } from "lucide-react";
const UpdateCategory = ({
	isOpen,
	onClose,
	categoryData,
	onUpdateCategory,
}) => {
	const [image, setImage] = useState(null);
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm({
		defaultValues: {
			name: categoryData?.name || "",
			description: categoryData?.description || "",
		},
	});

	// Update form when categoryData changes
	useEffect(() => {
		if (categoryData) {
			console.log(categoryData);
			reset({
				name: categoryData.name,
				description: categoryData.description,
			});
			if (categoryData.image) {
				setImage(categoryData.image);
			}
		}
	}, [categoryData, reset]);

	const handleImageChange = (e) => {
		const file = e.target.files[0];
		if (file) {
			const reader = new FileReader();
			reader.onloadend = () => {
				setImage({
					file,
					url: reader.result,
				});
			};
			reader.readAsDataURL(file);
		}
	};

	const removeImage = () => {
		setImage(null);
	};

	const onSubmit = async (data) => {
		try {
			// This will be replaced with your actual API call
			// console.log("Form data to be submitted:", {
			// 	...data,
			// 	image: image?.file,
			// 	categoryId: categoryData?._id,
			// });

			toast.success("Category updated successfully!");
			onUpdateCategory();
			onClose();
		} catch (error) {
			toast.error("Failed to update category");
			console.error("Update error:", error);
		}
	};

	if (!isOpen) return null;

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
							{image ? (
								<div className="relative">
									<img
										src={`${config.baseUrl}${image}`}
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
										<span className="text-4xl text-gray-500 mb-2">+</span>
										<span className="text-sm text-gray-400">
											Click to upload image
										</span>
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
					<div className="flex-1">
						<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
							<div>
								<label className="block text-sm font-medium text-gray-400 mb-2">
									Name
								</label>
								<input
									{...register("name", {
										required: "Name is required",
										maxLength: {
											value: 28,
											message: "Name cannot exceed 28 characters",
										},
									})}
									className="w-full px-4 py-2 border border-gray-700 rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								/>
								{errors.name && (
									<p className="mt-1 text-sm text-red-600">
										{errors.name.message}
									</p>
								)}
							</div>

							<div>
								<label className="block text-sm font-medium text-gray-400 mb-2">
									Description
								</label>
								<textarea
									{...register("description", {
										required: "Description is required",
										maxLength: {
											value: 80,
											message: "Description cannot exceed 80 characters",
										},
									})}
									rows={4}
									className="w-full px-4 py-2 border border-gray-700 rounded-md bg-gray-800 text-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
								/>
								{errors.description && (
									<p className="mt-1 text-sm text-red-600">
										{errors.description.message}
									</p>
								)}
							</div>

							<div className="flex justify-end gap-4">
								<button
									type="button"
									onClick={onClose}
									className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 rounded-md hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-600"
								>
									Cancel
								</button>
								<button
									type="submit"
									className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
								>
									Update Category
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
