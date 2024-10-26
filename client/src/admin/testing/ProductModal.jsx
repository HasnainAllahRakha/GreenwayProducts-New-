import React, { useState, useCallback, useMemo, useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import ColorPicker from "./ColorPicker";
import { useDispatch, useSelector } from "react-redux"; // Import these hooks
import { fetchCategories } from "../../redux/reducers/categorySlice"; // Adjust the path as needed
import "react-toastify/dist/ReactToastify.css";

const MAX_IMAGES = 3;

const ProductModal = ({ isOpen, onClose, onAddProduct }) => {
	const [categoryId, setCategoryId] = useState(null);
	const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(null);
	const dispatch = useDispatch();
	const categories = useSelector((state) => state.category.categories);
	const [images, setImages] = useState([]);
	const [selectedColors, setSelectedColors] = useState([]);
	const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
	const [subCategories, setSubCategories] = useState([]);
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);

	const {
		register,
		handleSubmit,
		reset,
		watch,
		formState: { errors },
	} = useForm();

	const formValues = watch();

	useEffect(() => {
		if (isOpen) {
			dispatch(fetchCategories());
		}
	}, [isOpen, dispatch]);

	const handleImageChange = useCallback(
		(e) => {
			const file = e.target.files?.[0];
			if (file && images.length < MAX_IMAGES) {
				setImages((prev) => [
					...prev,
					{
						url: URL.createObjectURL(file),
						file,
					},
				]);
			}
		},
		[images.length]
	);

	const removeImage = useCallback((index) => {
		setImages((prev) => prev.filter((_, i) => i !== index));
	}, []);

	const resetForm = useCallback(() => {
		reset();
		setSelectedColors([]);
		setImages([]);
		setIsSecondModalOpen(false);
		setSelectedSubCategoryId(null);
	}, [reset]);

	const handleFirstModalSubmit = useCallback(() => {
		if (images.length > 0) {
			setIsSecondModalOpen(true);
		}
	}, [images.length]);

	const handleCategoryChange = (e) => {
		const selectedId = e.target.value;
		if (!selectedId) {
			console.error("Selected category ID is null or undefined.");
			return;
		}
		setCategoryId(selectedId);
		fetchSubCategories(selectedId);
	};

	const fetchSubCategories = async (id) => {
		setLoading(true);
		try {
			const response = await fetch(
				`http://localhost:5000/api/v1/sub-category/by-category-id/${id}`
			);
			const data = await response.json();
			if (data.success) {
				setSubCategories(data.data);
			} else {
				setError("Failed to fetch subcategories");
			}
		} catch (err) {
			setError("An error occurred: " + err.message);
		} finally {
			setLoading(false);
		}
	};

	const handleSecondModalSubmit = useCallback(
		async (data) => {
			const formData = new FormData();
			Object.entries(data).forEach(([key, value]) => {
				formData.append(key, value);
			});
			formData.append("colors", JSON.stringify(selectedColors));
			formData.append("subCategory", selectedSubCategoryId);

			images.forEach((img) => formData.append("images", img.file));

			try {
				const response = await fetch(
					"http://localhost:5000/api/v1/product/create",
					{
						method: "POST",
						body: formData,
					}
				);
				if (!response.ok) throw new Error("Network response was not ok");

				toast.success("Product added successfully!");
				onAddProduct();
				resetForm();
				onClose();
			} catch (error) {
				toast.error("Failed to add product. Please try again.");
			}
		},
		[images, selectedColors, selectedSubCategoryId, resetForm, onClose]
	);

	const isNextButtonDisabled = useMemo(() => {
		return (
			!formValues.category ||
			!formValues.name ||
			!formValues.description ||
			selectedColors.length === 0 ||
			images.length === 0 ||
			!selectedSubCategoryId
		);
	}, [
		formValues.category,
		formValues.name,
		formValues.description,
		selectedColors.length,
		images.length,
		selectedSubCategoryId,
	]);
	const handleCancel = () => {
		resetForm();
		onClose();
	};
	if (!isOpen) return null;

	return (
		<>
			{!isSecondModalOpen ? (
				<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 ">
					<div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
						{/* Image Upload Section */}
						<div className="flex-none w-full md:w-1/4 md:mr-4">
							<h3 className="text-lg font-bold mb-4">Product Images</h3>
							{/* Image Preview */}
							<div className="flex flex-col gap-4 mb-4">
								{images.map((image, index) => (
									<div key={index} className="relative">
										<img
											src={image.url}
											alt={`Product ${index + 1}`}
											className="w-full h-24 object-cover rounded-lg border-2 border-gray-600"
										/>
										<button
											onClick={() => removeImage(index)}
											className="absolute top-1 right-1 bg-black text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
										>
											-
										</button>
									</div>
								))}
							</div>
							{/* Upload Button */}
							{images.length < MAX_IMAGES && (
								<label className="cursor-pointer block">
									<div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center hover:border-blue-500 transition-colors duration-200">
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
							{images.length === 0 && (
								<p className="text-red-500 text-sm mt-2">
									At least one image is required
								</p>
							)}
						</div>

						{/* Form Section */}
						<div className="flex-grow">
							<form onSubmit={handleSubmit(handleFirstModalSubmit)}>
								{/* Category Select */}
								<div className="mb-4">
									<label className="block mb-2">Category:</label>
									<select
										{...register("category", { required: true })}
										onChange={handleCategoryChange}
										className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
									>
										<option value="">Select a category</option>
										{categories.map((category) => (
											<option key={category._id} value={category._id}>
												{category.name}
											</option>
										))}
									</select>
									{errors.category && (
										<span className="text-red-500">Required</span>
									)}
								</div>

								{/* Subcategory Select */}
								<div className="mb-4">
									<label className="block mb-2">Subcategory:</label>
									<select
										value={selectedSubCategoryId}
										onChange={(e) => setSelectedSubCategoryId(e.target.value)}
										className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
										disabled={!subCategories.length}
									>
										<option value="">Select a subcategory</option>
										{subCategories.map((sub) => (
											<option key={sub._id} value={sub._id}>
												{sub.name}
											</option>
										))}
									</select>
									{selectedSubCategoryId === "" && (
										<span className="text-red-500">Required</span>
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
										{...register("description", { required: true })}
										className="w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"
									/>
									{errors.description && (
										<span className="text-red-500">Required</span>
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
										onClick={handleCancel}
										className="flex-1 p-2 text-white bg-gray-600 rounded hover:bg-gray-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500"
									>
										Cancel
									</button>
									<button
										type="submit"
										disabled={isNextButtonDisabled}
										className={`flex-1 p-2 text-white rounded transition-colors duration-200 focus:outline-none focus:ring-2 ${
											isNextButtonDisabled
												? "bg-gray-500 cursor-not-allowed"
												: "bg-blue-500 hover:bg-blue-600 focus:ring-blue-500"
										}`}
									>
										{isNextButtonDisabled ? "Please Fill All Fields" : "Next"}
									</button>
								</div>
							</form>
						</div>
					</div>
				</div>
			) : (
				<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 max-h-96">
					<div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full">
						<form onSubmit={handleSubmit(handleSecondModalSubmit)}>
							<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
								{/* Additional Fields */}
								{[
									{ name: "productCode", label: "Product Code" },
									{ name: "brand", label: "Brand" },
									{ name: "material", label: "Material" },
									{
										name: "packageQuantity",
										label: "Package Quantity",
										type: "number",
									},
									{ name: "productDimensions", label: "Product Dimensions" },
									{ name: "specialFeature", label: "Special Feature" },
									{ name: "recommendedSurface", label: "Recommended Surface" },
									{ name: "recommendedUsage", label: "Recommended Usage" },
								].map(({ name, label, type = "text" }) => (
									<div key={name} className="mb-4">
										<label className="block mb-2">{label}:</label>
										<input
											type={type}
											{...register(name, { required: true })}
											className="w-full p-2 bg-gray-700 rounded border border-gray-600"
											autoComplete="off"
										/>
										{errors[name] && (
											<span className="text-red-500">Required</span>
										)}
									</div>
								))}
							</div>

							{/* Buttons */}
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
									className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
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
