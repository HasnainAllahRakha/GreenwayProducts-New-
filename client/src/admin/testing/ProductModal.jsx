import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import ColorPicker from "./ColorPicker";
import "react-toastify/dist/ReactToastify.css";

const ProductModal = ({ isOpen, onClose }) => {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors },
	} = useForm();

	const [images, setImages] = useState([]);
	const [selectedColors, setSelectedColors] = useState([]);
	const [isSecondModalOpen, setIsSecondModalOpen] = useState(false); // State for second modal

	if (!isOpen) return null;

	const handleImageChange = (event) => {
		const files = Array.from(event.target.files);
		if (files.length + images.length > 3) {
			toast.error("You can only upload a maximum of 3 images.");
			return;
		}

		const newImages = files.map((file) => ({
			url: URL.createObjectURL(file),
			file: file,
		}));

		setImages((prev) => [...prev, ...newImages]);
	};

	const removeImage = (index) => {
		setImages((prevImages) => prevImages.filter((_, i) => i !== index));
		URL.revokeObjectURL(images[index].url);
	};

	const onSubmitFirstModal = (data) => {
		// Move to second modal
		setIsSecondModalOpen(true);
	};

	const onSubmitSecondModal = async (data) => {
		const productData = {
			...data,
			color: selectedColors,
			images: images.map((img) => img.file),
		};
		console.log(productData);
		toast.success("Product added successfully!");

		// Reset form fields, selected color, and images
		reset(); // Reset the form fields
		setSelectedColors(""); // Reset selected color
		setImages([]); // Clear uploaded images
		setIsSecondModalOpen(false);
		onClose();
	};

	return (
		<>
			{/* First Modal */}
			{/* First Modal */}
			{!isSecondModalOpen && (
				<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
					<div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
						{/* Left Side: Uploaded Images and Upload Card */}
						<div className="flex-none w-full md:w-1/4 md:mr-4">
							<h3 className="text-lg font-bold mb-4">
								Uploaded Product Images
							</h3>
							<div className="flex flex-col gap-4 mb-4">
								{images.length > 0 ? (
									images.map((image, index) => (
										<div key={index} className="relative">
											<img
												src={image.url}
												alt={`Product ${index + 1}`}
												className="w-full h-24 object-cover rounded-lg border-2 border-gray-600"
											/>
											<button
												type="button"
												onClick={() => removeImage(index)}
												className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center hover:bg-red-600 transition-colors text-sm"
											>
												×
											</button>
										</div>
									))
								) : (
									<p className="text-gray-500 text-sm">
										No images uploaded yet.
									</p>
								)}
							</div>

							{/* Upload Card */}
							{images.length < 3 && (
								<label className="cursor-pointer block">
									<div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex flex-col items-center justify-center hover:border-blue-500 transition-colors">
										<span className="text-3xl text-blue-400 hover:text-blue-500">
											+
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

						{/* Right Side: Form */}
						<div className="flex-grow">
							<h2 className="text-lg font-bold mb-4">Add Product</h2>
							<form onSubmit={handleSubmit(onSubmitFirstModal)}>
								{/* Category */}
								<div className="mb-4">
									<label htmlFor="category" className="block mb-2">
										Category:
									</label>
									<select
										id="category"
										{...register("category", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
									>
										<option value="">Select a category</option>
										<option value="electronics">Electronics</option>
										<option value="clothing">Clothing</option>
										<option value="home">Home</option>
										<option value="toys">Toys</option>
									</select>
									{errors.category && (
										<span className="text-red-500">Category is required.</span>
									)}
								</div>

								{/* Product Name */}
								<div className="mb-4">
									<label htmlFor="productName" className="block mb-2">
										Product Name:
									</label>
									<input
										type="text"
										id="productName"
										{...register("productName", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.productName && (
										<span className="text-red-500">
											Product name is required.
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
										{...register("description", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.description && (
										<span className="text-red-500">
											Description is required.
										</span>
									)}
								</div>

								{/* Product Color */}
								<div className="mb-4">
									<label className="block mb-2">Product Color:</label>
									<ColorPicker
										selectedColors={selectedColors}
										setSelectedColors={setSelectedColors}
									/>
									{selectedColors.length === 0 && (
										<span className="text-red-500">
											At least one color must be selected.
										</span>
									)}
								</div>

								{/* Next Button */}
								<div className="flex justify-end gap-2 mt-4">
									<button
										type="button"
										onClick={onClose}
										className="bg-gray-300 text-black rounded px-4 py-2 hover:bg-gray-400 transition-colors"
									>
										Cancel
									</button>
									<button
										type="submit"
										className="bg-blue-500 text-white rounded px-4 py-2 hover:bg-blue-600 transition-colors"
									>
										Next
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			)}

			{/* Second Modal */}
			{/* Second Modal */}
			{isSecondModalOpen && (
				<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
					<div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full">
						<h2 className="text-lg font-bold mb-4">
							Additional Product Details
						</h2>
						<form onSubmit={handleSubmit(onSubmitSecondModal)}>
							{/* First Row: Product Code and Brand */}
							<div className="flex flex-wrap -mx-2 mb-4">
								<div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
									<label htmlFor="productCode" className="block mb-2">
										Product Code:
									</label>
									<input
										type="text"
										id="productCode"
										{...register("productCode", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.productCode && (
										<span className="text-red-500">
											Product Code is required.
										</span>
									)}
								</div>

								<div className="w-full md:w-1/2 px-2">
									<label htmlFor="brand" className="block mb-2">
										Brand:
									</label>
									<input
										type="text"
										id="brand"
										{...register("brand", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.brand && (
										<span className="text-red-500">Brand is required.</span>
									)}
								</div>
							</div>

							{/* Second Row: Material and Package Quantity */}
							<div className="flex flex-wrap -mx-2 mb-4">
								<div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
									<label htmlFor="material" className="block mb-2">
										Material:
									</label>
									<input
										type="text"
										id="material"
										{...register("material", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.material && (
										<span className="text-red-500">Material is required.</span>
									)}
								</div>

								<div className="w-full md:w-1/2 px-2">
									<label htmlFor="packageQuantity" className="block mb-2">
										Package Quantity:
									</label>
									<input
										type="number"
										id="packageQuantity"
										{...register("packageQuantity", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.packageQuantity && (
										<span className="text-red-500">
											Package Quantity is required.
										</span>
									)}
								</div>
							</div>

							{/* Third Row: Product Dimensions and Special Feature */}
							{/* Third Row: Product Dimensions and Special Feature */}
							<div className="flex flex-wrap -mx-2 mb-4">
								<div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
									<label htmlFor="productDimensions" className="block mb-2">
										Product Dimensions:
									</label>
									<input
										type="text"
										id="productDimensions"
										{...register("productDimensions", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.productDimensions && (
										<span className="text-red-500">
											Product Dimensions are required.
										</span>
									)}
								</div>

								<div className="w-full md:w-1/2 px-2">
									<label htmlFor="specialFeature" className="block mb-2">
										Special Feature:
									</label>
									<input
										type="text"
										id="specialFeature"
										{...register("specialFeature", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.specialFeature && (
										<span className="text-red-500">
											Special Feature is required.
										</span>
									)}
								</div>
							</div>

							<div className="flex flex-wrap -mx-2 mb-4">
								<div className="w-full md:w-1/2 px-2 mb-4 md:mb-0">
									<label htmlFor="recommendedSurface" className=" mb-2">
										Recommended Surface:
									</label>
									<input
										type="text"
										id="recommendedSurface"
										{...register("recommendedSurface", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.productDimensions && (
										<span className="text-red-500">
											Recommended Surface are required.
										</span>
									)}
								</div>

								<div className="w-full md:w-1/2 px-2">
									<label htmlFor="specialFeature" className=" mb-2">
										Recommended Usage:
									</label>
									<input
										type="text"
										id="recommendedUsage"
										{...register("recommendedUsage", { required: true })}
										className="border rounded w-full p-2 bg-gray-700 text-white border-gray-600"
										autoComplete="off"
									/>
									{errors.specialFeature && (
										<span className="text-red-500">
											recommendedUsage is required.
										</span>
									)}
								</div>
							</div>

							{/* Submit Button */}
							<div className="flex justify-end gap-2">
								<button
									type="button"
									onClick={() => setIsSecondModalOpen(false)}
									className="bg-gray-300 text-black rounded px-4 py-2 hover:bg-gray-400 transition-colors"
								>
									Back
								</button>
								<button
									type="submit"
									className="bg-green-500 text-white rounded px-4 py-2 hover:bg-green-600 transition-colors"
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
