import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import AddSubcategory from "../admin/modals/AddSubCategory";
import AddCategory from "../admin/modals/AddCategory";

const CategoriesTables = () => {
  const BaseURL = "http://localhost:5000";
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const categoriesPerPage = 10;

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isSubCategoryModalOpen, setIsSubCategoryModalOpen] = useState(false);
  const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false); //

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${BaseURL}/api/v1/category`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const json = await response.json();
      setCategories(json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Pagination calculations
  const indexOfLastCategories = currentPage * categoriesPerPage;
  const indexOfFirstCategories = indexOfLastCategories - categoriesPerPage;

  // Search by category name
  const filteredCategories = categories.filter((category) =>
    category.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentCategories = filteredCategories.slice(
    indexOfFirstCategories,
    indexOfLastCategories
  );
  const totalPages = Math.ceil(filteredCategories.length / categoriesPerPage);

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

  // Open modal
  const openModal = (category) => {
    setSelectedCategory(category);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCategory(null);
  };

  // Open Add SubCategory Modal
  const openSubCategoryModal = (category) => {
    setSelectedCategory(category); // Set the selected category for the subcategory
    setIsSubCategoryModalOpen(true);
  };

  // Close Add SubCategory Modal
  const closeSubCategoryModal = () => {
    setIsSubCategoryModalOpen(false);
    setSelectedCategory(null);
  };

  // Close Add Category Modal
  const closeAddCategoryModal = () => {
    setIsAddCategoryModalOpen(false);
  };

  const openAddCategoryModal = () => {
    setIsAddCategoryModalOpen(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Categories
        </h2>
        <div className="flex items-center gap-2">
          <SearchBarBlog
            placeholder="Search by name"
            onSearch={handleSearch}
          />
          <button
            onClick={openAddCategoryModal}
            className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
          >
            + Add Category
          </button>
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full text-sm sm:text-base table-auto">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Name</th>
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Created At</th>
                <th className="pb-4 font-medium">Updated At</th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentCategories.map((category) => (
                <tr
                  key={category.id}
                  className="border-b border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600">{category.name}</td>
                  <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
                    {category.description}
                  </td>
                  <td className="py-4 text-gray-600">{formatDate(category.createdAt)}</td>
                  <td className="py-4 text-gray-600">{formatDate(category.updatedAt)}</td>
                  <td className="py-4">
                    <button
                      onClick={() => openModal(category)}
                      className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
                    >
                      View
                    </button>
                    <button
                      onClick={() => openSubCategoryModal(category)}
                      className="ml-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                    >
                      + Sub category
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
        <div className="text-gray-500">
          Showing {indexOfFirstCategories + 1} to{" "}
          {Math.min(indexOfLastCategories, filteredCategories.length)} of{" "}
          {filteredCategories.length} categories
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

      {/* Modal for Viewing Category Details */}
      {isModalOpen && selectedCategory && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
            <h2 className="text-xl font-semibold mb-4">Category Details</h2>
            <div className="mb-4">
              <strong>Name:</strong> {selectedCategory.name}
            </div>
            <div className="mb-4">
              <strong>Description:</strong> {selectedCategory.description}
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => handleUpdate(selectedCategory.id)} // Call the update handler with the category ID
                className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-80 transition-colors"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add SubCategory Modal */}
      {isSubCategoryModalOpen && selectedCategory && (
        <AddSubcategory
          isOpen={isSubCategoryModalOpen}
          onClose={closeSubCategoryModal}
          categoryId={selectedCategory._id} // Pass the category ID
          categoryName={selectedCategory.name} // Pass the category name
        />
      )}

      {/* Add Category Modal */}
      {/* Modal for Add Category */}
      {isAddCategoryModalOpen && (
        <AddCategory
          isOpen={isAddCategoryModalOpen}
          onClose={closeAddCategoryModal}
          onAddCategory={() => {
            fetchCategories();
            closeAddCategoryModal();
          }}
        />
      )}
    </div>
  );
};

export default CategoriesTables;
