import React, { useState } from "react";
import AddCategory from "../modals/AddCategory";
import ProductModal from "../testing/ProductModal";

const Category = () => {
	const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);
	const [isProductModalOpen, setIsProductModalOpen] = useState(false);

	const openAddCategoryModal = () => setIsAddCategoryModalOpen(true);
	const closeAddCategoryModal = () => setIsAddCategoryModalOpen(false);

	const openProductModal = () => setIsProductModalOpen(true);
	const closeProductModal = () => setIsProductModalOpen(false);

	return (
		<div>
			<button
				onClick={openAddCategoryModal}
				className="px-4 py-2 bg-green-500 text-white rounded mr-4"
			>
				Add Category
			</button>

			<button
				onClick={openProductModal}
				className="px-4 py-2 bg-blue-500 text-white rounded"
			>
				Add Product
			</button>

			{/* AddCategory modal */}
			<AddCategory
				isOpen={isAddCategoryModalOpen}
				onClose={closeAddCategoryModal}
			/>

			{/* ProductModal */}
			<ProductModal isOpen={isProductModalOpen} onClose={closeProductModal} />
		</div>
	);
};

export default Category;
