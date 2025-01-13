import React, { useState } from "react";
import AddCategory from "../../Component/Admin/Common/Modals/AddCategory";
import ProductModal from "../../Component/Admin/Common/Test/ProductModal";
import AddSubCategory from "../../Component/Admin/Common/Modals/AddSubCategory"; // Import AddSubCategory
import AddBlog from "../../Component/Admin/Common/Modals/AddBlog";

const Category = () => {
	const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);
	const [isProductModalOpen, setIsProductModalOpen] = useState(false);
	const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
	const [isAddSubCategoryModalOpen, setIsAddSubCategoryModalOpen] =
		useState(false); // State for SubCategory Modal

	const openAddCategoryModal = () => setIsAddCategoryModalOpen(true);
	const closeAddCategoryModal = () => setIsAddCategoryModalOpen(false);

	const openAddBlogModal = () => setIsBlogModalOpen(true);
	const closeAddBlogModal = () => setIsBlogModalOpen(false);

	const openProductModal = () => setIsProductModalOpen(true);
	const closeProductModal = () => setIsProductModalOpen(false);

	const openAddSubCategoryModal = () => setIsAddSubCategoryModalOpen(true); // Function to open SubCategory Modal
	const closeAddSubCategoryModal = () => setIsAddSubCategoryModalOpen(false); // Function to close SubCategory Modal

	const categoryId = "6719e774d6bcbffe048a092f"; // Example Category ID
	const categoryName = "Example Category"; // Example Category Name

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
				className="px-4 py-2 bg-blue-500 text-white rounded mr-4"
			>
				Add Product
			</button>

			<button
				onClick={openAddSubCategoryModal} // Open SubCategory Modal
				className="px-4 py-2 bg-purple-500 text-white rounded"
			>
				Add SubCategory
			</button>

			<button
				onClick={openAddBlogModal} // Open SubCategory Modal
				className="px-4 py-2 bg-blue-500 text-white rounded"
			>
				Add Blog
			</button>

			{/* AddCategory modal */}
			<AddCategory
				isOpen={isAddCategoryModalOpen}
				onClose={closeAddCategoryModal}
			/>

			{/* ProductModal */}
			<ProductModal isOpen={isProductModalOpen} onClose={closeProductModal} />

			{/* AddSubCategory Modal */}
			<AddSubCategory
				isOpen={isAddSubCategoryModalOpen}
				onClose={closeAddSubCategoryModal}
				categoryId={categoryId}
				categoryName={categoryName}
			/>
			<AddBlog isOpen={isBlogModalOpen} onClose={closeAddBlogModal} />
		</div>
	);
};

export default Category;
