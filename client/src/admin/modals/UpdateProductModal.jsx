import React, { useState, useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useForm } from "react-hook-form";
import {
	fetchCategories,
	fetchCategoryById,
} from "../../redux/reducers/categorySlice";
import { fetchSubCategoryById } from "../../redux/reducers/subCategorySlice";
import { toast } from "react-toastify";
import { ImageIcon } from "lucide-react";
import ColorPicker from "../testing/ColorPicker";
import { baseUrl } from "../../Urls";
import { Loader } from "lucide-react";
import ProductImage from "./ProductImage";

const MAX_IMAGES = 3;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB

const UpdateProductModal = ({
	isOpen,
	onClose,
	productData: initialProductData,
	onUpdate,
}) => {
	const dispatch = useDispatch();
	const categories = useSelector((state) => state.category.categories);
	const [subCategories, setSubCategories] = useState([]);
	const [selectedColors, setSelectedColors] = useState([]);
	const [isLoading, setIsLoading] = useState(false);
	const [productData, setProductData] = useState(initialProductData);
	const [error, setError] = useState(null);
	const [existingImages, setExistingImages] = useState([]);
	const [uploadedImages, setUploadedImages] = useState([]);
	const [isSecondModalOpen, setIsSecondModalOpen] = useState(false);
	const [pendingUploads, setPendingUploads] = useState(new Map());
	const [subCategory, setSubCategory] = useState(null);

	// Redux state: You may want to use Redux for subCategory data (or use local state)
	const { subCategoryData, loading } = useSelector(
		(state) => state.subCategory
	);
	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		watch,
	} = useForm();

	const formValues = watch();

	useEffect(() => {
		if (isOpen) {
			dispatch(fetchCategories());
		}
	}, [isOpen, dispatch]);

	useEffect(() => {
		if (productData) {
			setExistingImages(productData.images || []);
			setValue("name", productData.name || "");
			setValue("productCode", productData.productCode || "");
			setValue("description", productData.description || "");
			setValue("material", productData.material || "");
			setValue("packageQuantity", productData.packageQuantity || 0);
			setValue("brand", productData.brand || "");
			setValue("category", productData.category?._id || "");
			setValue("subCategory", productData.subCategory?._id || "");
			setValue("productDimensions", productData.productDimensions || "");
			setValue("specialFeature", productData.specialFeature || "");
			setValue("recommendedSurface", productData.recommendedSurface || "");
			setValue("recommendedUsage", productData.recommendedUsage || "");

			try {
				const parsedColors = JSON.parse(productData.colors[0]) || [];
				setSelectedColors(parsedColors);
			} catch (error) {
				console.error("Error parsing colors:", error);
				setSelectedColors([]);
			}

			// Fetch the category details and corresponding subcategories
			if (productData.category?._id) {
				const fetchCategoryData = async () => {
					try {
						const categoryResponse = await dispatch(
							fetchCategoryById(productData.category._id)
						);
						// Check if the response is successful
						if (categoryResponse.error) {
							console.error("Error fetching category:", categoryResponse.error);
						} else {
							console.log("Fetched Category Data:", categoryResponse);
						}
					} catch (error) {
						console.error("Error while dispatching fetchCategoryById:", error);
					}
				};

				const fetchSubCategoryData = async () => {
					try {
						const subCategoryResponse = await dispatch(
							fetchSubCategoryById(productData.subCategory._id)
						);
						// Check if the response is successful
						if (subCategoryResponse.error) {
							console.error(
								"Error fetching subcategory:",
								subCategoryResponse.error
							);
						} else {
							console.log("Fetched Subcategory Data:", subCategoryResponse);
							setSubCategories(subCategoryResponse.data || []);
						}
					} catch (error) {
						console.error(
							"Error while dispatching fetchSubCategoryById:",
							error
						);
					}
				};

				fetchCategoryData();
				fetchSubCategoryData();
			}
		}
	}, [isOpen, productData, setValue, dispatch]);

	const fetchProductData = useCallback(async () => {
		try {
			const response = await fetch(
				`${baseUrl}/api/v1/product/${initialProductData._id}`
			);
			const data = await response.json();

			if (response.ok && data.success) {
				const product = data.data;

				setProductData({
					_id: product._id,
					name: product.name || "",
					description: product.description || "",
					category: product.category?.name || "", // category name
					images: product.images || [], // array of images
					subCategory: product.subCategory || "",
					colors: JSON.parse(product.colors[0] || "[]"), // parse colors array
					productCode: product.productCode || "",
					brand: product.brand || "",
					material: product.material || "",
					packageQuantity: product.packageQuantity || 0,
					specialFeature: product.specialFeature || "",
					recommendedSurface: product.recommendedSurface || "",
					recommendedUsage: product.recommendedUsage || "",
					isActive: product.isActive || false,
					isDeleted: product.isDeleted || false,
					createdAt: product.createdAt,
					updatedAt: product.updatedAt,
				});
			} else {
				toast.error("Failed to fetch updated product data");
			}
		} catch (error) {
			toast.error(
				"An error occurred while fetching product data: " + error.message
			);
		}
	}, [initialProductData._id]);

	const validateImage = (file) => {
		if (!file) return "Please select an image";
		if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
			return "Invalid file type. Please upload JPEG, PNG, or WebP images";
		}
		if (file.size > MAX_IMAGE_SIZE) {
			return "Image size should be less than 5MB";
		}
		return null;
	};

	const handleImageChange = useCallback(
		async (e) => {
			const files = Array.from(e.target.files || []);
			const remainingSlots = MAX_IMAGES - existingImages.length;

			if (files.length > remainingSlots) {
				toast.error(`You can only upload ${remainingSlots} more image(s)`);
				return;
			}

			for (const file of files) {
				const error = validateImage(file);
				if (error) {
					toast.error(error);
					continue;
				}

				// Create temporary URL for preview
				const previewUrl = URL.createObjectURL(file);

				// Upload the image
				const formData = new FormData();
				formData.append("images", file);

				try {
					const response = await fetch(
						`${baseUrl}/api/v1/product/change-image/${productData._id}`,
						{
							method: "PATCH",
							body: formData,
						}
					);

					if (!response.ok) throw new Error("Failed to upload image");

					const result = await response.json();
					console.log(result);

					// Add to existing images
					setExistingImages((prev) => [...prev, result.image]);

					// Clean up preview URL
					fetchProductData();
					URL.revokeObjectURL(previewUrl);
				} catch (error) {
					toast.error(error.message || "Failed to upload image");
				}
			}
		},
		[existingImages.length, productData._id]
	);

	const removeImage = async (imagePath) => {
		if (existingImages.length === 1) {
			toast.error("At least one image is required");
			return; // Prevent deletion
		}
		try {
			const response = await fetch(
				`${baseUrl}/api/v1/product/image/${productData._id}`,
				{
					method: "DELETE",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ imagePath: imagePath.trim() }),
				}
			);

			if (!response.ok) throw new Error("Failed to delete image");
			setExistingImages((prevImages) =>
				prevImages.filter((img) => img !== imagePath)
			);
			toast.success("Image removed successfully!");
			fetchProductData();
		} catch (error) {
			toast.error(error.message || "Failed to remove image");
		}
	};

	const handleCategoryChange = (e) => {
		const selectedId = e.target.value;
		if (selectedId) {
			fetchSubCategories(selectedId);
			setValue("category", selectedId);
		} else {
			setSubCategories([]); // Clear subcategories if no category is selected
		}
	};

	const handleFirstModalSubmit = async (data) => {
		if (existingImages.length === 0) {
			toast.error("At least one image is required");
			return;
		}
		setIsSecondModalOpen(true);
	};
	const fetchSubCategories = async (categoryId) => {
		setIsLoading(true);
		try {
			const response = await fetch(
				`http://localhost:5000/api/v1/sub-category/by-category-id/${categoryId}`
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
			setIsLoading(false);
		}
	};
	const handleSecondModalSubmit = async (data) => {
		try {
			setIsLoading(true);

			const updatedData = {
				...data,
				colors: JSON.stringify(selectedColors),
				images: existingImages,
			};

			const response = await fetch(
				`${baseUrl}/api/v1/product/update/${productData._id}`,
				{
					method: "PATCH",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify(updatedData),
				}
			);

			if (!response.ok) throw new Error("Failed to update product");

			const result = await response.json();
			toast.success("Product updated successfully!");

			// Call onUpdate callback if provided
			if (onUpdate) {
				onUpdate(result.data);
			}

			onClose();
		} catch (err) {
			toast.error(err.message || "Failed to update product");
			setError(err.message || "Failed to update product");
		} finally {
			setIsLoading(false);
		}
	};
	const isNextButtonDisabled =
		!formValues.category ||
		!formValues.name ||
		!formValues.description ||
		selectedColors.length === 0 ||
		existingImages.length === 0 ||
		!formValues.subCategory;

	if (!isOpen || !productData) return null;

	return (
		<>
			{!isSecondModalOpen ? (
				<div className="fixed inset-0 flex items-center justify-center  bg-black bg-opacity-50 z-50">
					<div className="bg-gray-800 text-white p-6 rounded shadow-md max-w-4xl w-full flex flex-col md:flex-row">
						{/* Image Upload Section */}
						<div className="w-full md:w-1/3 mb-4 mr-5">
							<div className="sticky top-0">
								<h3 className="text-lg font-bold mb-4 flex items-center gap-2">
									<ImageIcon className="w-5 h-5" />
									Product Images
								</h3>
								<div className="space-y-4">
									{/* Existing Images */}
									{existingImages.map((image) => (
										<ProductImage
											key={image} // Unique key based on the image source
											src={image}
											onRemove={removeImage}
											path={image}
										/>
									))}

									{/* Upload Input */}
									{existingImages.length < MAX_IMAGES && (
										<label className="cursor-pointer block">
											<div className="w-full h-24 border-2 border-dashed border-blue-400 rounded-lg flex flex-col items-center justify-center gap-2 hover:border-blue-500 transition-colors duration-200">
												<div className="w-6 h-6 text-blue-400">+</div>
												<span className="text-sm text-blue-400">Add Image</span>
												<input
													type="file"
													accept="image/*"
													onChange={handleImageChange}
													multiple
													className="hidden"
												/>
											</div>
										</label>
									)}
								</div>
							</div>
						</div>

						{/* Form Section */}
						<div className="flex-grow mt-4 ">
							<form onSubmit={handleSubmit(handleFirstModalSubmit)}>
								{/* Category Select */}
								<div className="mb-4">
									<label className="block text-sm mb-2">Category</label>
									<select
										{...register("category", { required: true })}
										onChange={handleCategoryChange}
										className={`w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200"${
											errors.category ? "border-red-500" : ""
										}`}
									>
										<option value="">Select a category</option>
										{categories.map((cat) => (
											<option key={cat._id} value={cat._id}>
												{cat.name}
											</option>
										))}
									</select>
								</div>

								<div className="mb-4">
									<label className="block text-sm mb-2">Subcategory</label>
									<select
										{...register("subCategory", { required: true })}
										className={`w-full p-2 bg-gray-700 rounded border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors duration-200 ${
											errors.subCategory ? "border-red-500" : ""
										}`}
									>
										<option value="">Select a subcategory</option>
										{subCategories.map((sub) => (
											<option key={sub._id} value={sub._id}>
												{sub.name}
											</option>
										))}
									</select>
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
										onClick={onClose}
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
				<div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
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
									Update Product
								</button>
							</div>
						</form>
					</div>
				</div>
			)}
		</>
	);
};

export default UpdateProductModal;
