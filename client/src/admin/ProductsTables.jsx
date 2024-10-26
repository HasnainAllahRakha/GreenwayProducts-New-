import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import AddProduct from "../admin/testing/ProductModal";
import UpdateProductModal from "./modals/UpdateProductModal";
import { toast } from "react-toastify";

const ProductsTables = () => {
	const BaseURL = "http://localhost:5000";
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [currentPage, setCurrentPage] = useState(1);
	const [searchTerm, setSearchTerm] = useState(""); // Search by product name
	const [isProductAddModalOpen, setIsProductAddModalOpen] = useState(false);
	const [isUpdateProductModalOpen, setIsUpdateProductModalOpen] =
		useState(false);
	const productsPerPage = 10;

	const [isModalOpen, setIsModalOpen] = useState(false);
	const [selectedProduct, setSelectedProduct] = useState(null);

	const fetchProducts = async () => {
		try {
			const response = await fetch(`${BaseURL}/api/v1/product`, {
				method: "GET",
				headers: { "Content-Type": "application/json" },
			});

			if (!response.ok) {
				throw new Error(`HTTP error! status: ${response.status}`);
			}

			const json = await response.json();
			setProducts(json.data);
			setLoading(false);
		} catch (error) {
			console.error("Failed to fetch products:", error);
			setLoading(false);
		}
	};

	useEffect(() => {
		fetchProducts();
	}, []);
	const handleEditClick = (product) => {
		setSelectedProduct(product);
		setIsUpdateProductModalOpen(true);
	};

	// Handle closing the update modal
	const handleCloseModal = () => {
		setSelectedProduct(null);
		setIsUpdateProductModalOpen(false);
	};
	// Handle successful product update
	const handleProductUpdate = (updatedProduct) => {
		// Update the local state with the updated product
		setProducts((prevProducts) =>
			prevProducts.map((product) =>
				product._id === updatedProduct._id ? updatedProduct : product
			)
		);

		// Show success message
		toast.success("Product updated successfully");

		// Close the modal
		handleCloseModal();

		// Optionally refresh the entire product list
		fetchProducts();
	};
	const indexOfLastProduct = currentPage * productsPerPage;
	const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

	const filteredProducts = products.filter((product) =>
		product.name.toLowerCase().includes(searchTerm.toLowerCase())
	);

	const currentProducts = filteredProducts.slice(
		indexOfFirstProduct,
		indexOfLastProduct
	);
	const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

	const handleNextPage = () => {
		if (currentPage < totalPages) {
			setCurrentPage(currentPage + 1);
		}
	};

	const handlePreviousPage = () => {
		if (currentPage > 1) {
			setCurrentPage(currentPage - 1);
		}
	};

	const handleSearch = (term) => {
		setSearchTerm(term);
		setCurrentPage(1); // Reset to page 1 when searching
	};

	const openModal = (product) => {
		setSelectedProduct(product);
		setIsModalOpen(true);
	};

	const closeModal = () => {
		setIsModalOpen(false);
		setSelectedProduct(null);
	};

	// Handle Add Product Modal
	const openAddProductModal = () => {
		setIsProductAddModalOpen(true);
	};

	const closeAddProductModal = () => {
		setIsProductAddModalOpen(false);
	};
	const openUpdateModal = () => {
		setIsModalOpen(false); // Close previous modal
		// Set the selected product for the update modal
		setIsUpdateProductModalOpen(true);
	};
	const closeUpdateModal = () => {
		setIsUpdateProductModalOpen(false);
	};

	return (
		<div className="p-6 bg-white rounded-xl shadow-sm">
			<div className="flex justify-between items-center mb-6">
				<h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
					Products
				</h2>
				<div className="flex items-center gap-2">
					<SearchBarBlog
						placeholder="Search by product name..."
						onSearch={handleSearch}
					/>
					<button
						onClick={openAddProductModal}
						className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
					>
						+ Add Product
					</button>
				</div>
			</div>

			{loading ? (
				<Loader />
			) : (
				<div className="w-full overflow-x-auto">
					<table className="w-full min-w-[900px] text-sm sm:text-base">
						<thead>
							<tr className="text-left text-gray-500 border-b text-[12px]">
								<th className="pb-4 font-medium">Product Code</th>
								<th className="pb-4 font-medium">Name</th>
								<th className="pb-4 font-medium">Description</th>
								<th className="pb-4 font-medium">Brand</th>
								<th className="pb-4 font-medium">Material</th>
								<th className="pb-4 font-medium">Package quantity</th>
								<th className="pb-4 font-medium">Actions</th>
							</tr>
						</thead>
						<tbody>
							{currentProducts.map((product) => (
								<tr
									key={product.id}
									className="border-b border-gray-100 text-[12px]"
								>
									<td className="py-4 text-gray-600 font-semibold">
										{product?.productCode}
									</td>
									<td className="py-4 text-gray-600">{product?.name}</td>
									<td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
										{product?.description}
									</td>
									<td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
										{product?.brand}
									</td>
									<td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
										{product?.material}
									</td>
									<td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
										{product?.packageQuantity}
									</td>
									<td className="py-4">
										<button
											onClick={() => openModal(product)}
											className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
										>
											View
										</button>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}

			<div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
				<div className="text-gray-500">
					Showing {indexOfFirstProduct + 1} to{" "}
					{Math.min(indexOfLastProduct, filteredProducts.length)} of{" "}
					{filteredProducts.length} products
				</div>
				<div className="flex gap-2">
					<button
						className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
							currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""
						}`}
						onClick={handlePreviousPage}
						disabled={currentPage === 1}
					>
						←
					</button>
					<button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white">
						{currentPage}
					</button>
					<button
						className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${
							currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""
						}`}
						onClick={handleNextPage}
						disabled={currentPage === totalPages}
					>
						→
					</button>
				</div>
			</div>

			{isModalOpen && (
				<div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
					<div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
						<h2 className="text-xl font-semibold mb-4">Product Details</h2>
						<div className="mb-4">
							<strong>Product:</strong> {selectedProduct.name}
						</div>
						<div className="mb-4">
							<strong>Description:</strong> {selectedProduct.description}
						</div>
						<div className="flex justify-end gap-2">
							<button
								onClick={closeModal}
								className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
							>
								Close
							</button>
							<button
								onClick={() => openUpdateModal()} // Open modal on click
								className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-80 transition-colors"
							>
								Update
							</button>
						</div>
					</div>
				</div>
			)}

			{isProductAddModalOpen && (
				<AddProduct
					isOpen={isProductAddModalOpen}
					onClose={closeAddProductModal}
					onAddProduct={() => {
						fetchProducts(); // Refresh product list
						closeAddProductModal();
					}}
				/>
			)}
			{isUpdateProductModalOpen && (
				<UpdateProductModal
					isOpen={isUpdateProductModalOpen}
					onClose={closeUpdateModal}
					productData={selectedProduct}
					onUpdate={handleProductUpdate}

					// Pass the product data to modal
				/>
			)}
		</div>
	);
};

export default ProductsTables;
