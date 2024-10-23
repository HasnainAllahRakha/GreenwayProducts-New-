// src/components/ProductModal.jsx

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import ColorPicker from "./ColorPicker"; // Import the ColorPicker component
import "react-toastify/dist/ReactToastify.css";

const ProductModal = ({ isOpen, onClose }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();
	const [images, setImages] = useState([]);
	const [selectedColor, setSelectedColor] = useState("");
	if (!isOpen) return null;

	const onSubmit = async (data) => {
		// Include selectedColor in the data submitted
		const productData = { ...data, color: selectedColor, images };

		// Handle form submission logic (e.g., send to API)
		console.log(productData);

		// Show a success message
		toast.success("Product added successfully!");
		onClose(); // Close the modal after submission
	};

	const handleImageChange = (event) => {
		const files = Array.from(event.target.files);
		if (files.length + images.length > 3) {
			toast.error("You can only upload a maximum of 3 images.");
			return;
		}
		setImages((prevImages) => [...prevImages, ...files]);
	};

	const removeImage = (index) => {
		setImages((prevImages) => prevImages.filter((_, i) => i !== index));
	};

	return (
		isOpen && (
			<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
				<div className="bg-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
					{/* Left Side: Image Previews */}
					<div className="flex-none w-full md:w-1/3 md:mr-4">
						<h3 className="text-lg font-bold mb-4">Product Images</h3>
						{images.length > 0 ? (
							<div className="flex flex-col space-y-2">
								{images.map((image, index) => (
									<div key={index} className="relative">
										<img
											src={URL.createObjectURL(image)}
											alt={`Product Image ${index + 1}`}
											className="h-24 w-24 object-cover rounded border border-gray-300"
										/>
										<button
											type="button"
											onClick={() => removeImage(index)}
											className="absolute top-0 right-0 bg-red-500 text-white rounded-full p-1"
										>
											X
										</button>
									</div>
								))}
							</div>
						) : (
							<p className="text-gray-600">No images uploaded yet.</p>
						)}
					</div>

					{/* Right Side: Form */}
					<div className="flex-grow">
						<h2 className="text-lg font-bold mb-4">Add Product</h2>
						<form onSubmit={handleSubmit(onSubmit)}>
							{/* Product Name */}
							<div className="mb-4">
								<label htmlFor="productName" className="block mb-2">
									Product Name:
								</label>
								<input
									type="text"
									id="productName"
									{...register("productName", { required: true })}
									className="border rounded w-full p-2"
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
									className="border rounded w-full p-2"
								/>
								{errors.description && (
									<span className="text-red-500">Description is required.</span>
								)}
							</div>

							{/* Category Dropdown */}
							<div className="mb-4">
								<label htmlFor="category" className="block mb-2">
									Category:
								</label>
								<select
									id="category"
									{...register("category", { required: true })}
									className="border rounded w-full p-2"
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

							{/* Image Upload */}
							<div className="mb-4">
								<label htmlFor="images" className="block mb-2">
									Product Images (max 3):
								</label>
								<input
									type="file"
									id="images"
									multiple
									onChange={handleImageChange}
									className="border rounded w-full p-2"
								/>
								{images.length > 0 && (
									<p className="text-gray-600">
										{images.length} image(s) selected.
									</p>
								)}
							</div>

							{/* Product Color */}
							<div className="mb-4">
								<label htmlFor="color" className="block mb-2">
									Product Color:
								</label>
								<ColorPicker
									selectedColor={selectedColor}
									setSelectedColor={setSelectedColor}
								/>
								{selectedColor === "" && (
									<span className="text-red-500">
										Product color is required.
									</span>
								)}
							</div>

							<button
								type="submit"
								className="bg-blue-500 text-white rounded p-2"
							>
								Add Product
							</button>
							<button
								type="button"
								onClick={onClose}
								className="bg-gray-300 text-black rounded p-2 ml-2"
							>
								Cancel
							</button>
						</form>
					</div>
				</div>
			</div>
		)
	);
};

export default ProductModal;
