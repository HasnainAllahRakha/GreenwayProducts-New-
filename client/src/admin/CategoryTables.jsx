import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import AddSubcategory from "../admin/modals/AddSubCategory";
import AddCategory from "../admin/modals/AddCategory";
import UpdateCatergory from "../admin/modals/UpdateCatergory";
import { toast } from "react-toastify"; // For displaying messages
import { ChevronDown, ChevronLeft } from "lucide-react";

const CategoriesTable = () => {
  const BaseURL = "http://localhost:5000";
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const categoriesPerPage = 10;

  // Modal states
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isSubCategoryModalOpen, setIsSubCategoryModalOpen] = useState(false);
  const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [errorMessage, setErrorMessage] = useState(""); // Error message state
  const [isUpdateCategoryModalOpen, setIsUpdateCategoryModalOpen] =
    useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const token = localStorage.getItem("token");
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
    setCurrentPage(1);
  };

  // Modal handlers
  const openViewModal = (category) => {
    setSelectedCategory(category);
    setIsViewModalOpen(true);
  };

  const closeViewModal = () => {
    setIsViewModalOpen(false);
    setSelectedCategory(null);
  };

  const openUpdateModal = () => {
    setIsViewModalOpen(false);
    setIsUpdateCategoryModalOpen(true);
  };

  const closeUpdateModal = () => {
    setIsUpdateCategoryModalOpen(false);
    setSelectedCategory(null);
  };

  const openSubCategoryModal = (category) => {
    setSelectedCategory(category);
    setIsSubCategoryModalOpen(true);
  };

  const closeSubCategoryModal = () => {
    setIsSubCategoryModalOpen(false);
    setSelectedCategory(null);
  };

  const openAddCategoryModal = () => {
    setIsAddCategoryModalOpen(true);
  };

  const closeAddCategoryModal = () => {
    setIsAddCategoryModalOpen(false);
  };

  const handleUpdateSuccess = () => {
    fetchCategories();
    closeUpdateModal();
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  // Handle Delete Category
  const handleDeleteCategory = async (categoryId) => {
    try {
      const response = await fetch(
        `${BaseURL}/api/v1/sub-category?category=${categoryId}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`, // Pass Bearer token
          },
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message);
      }

      // If successful, remove the category from the state
      setCategories((prevCategories) =>
        prevCategories.filter((category) => category._id !== categoryId)
      );

      // Show success message
      toast.success("Category deleted successfully");
    } catch (error) {
      // Handle error when category is in use
      toast.error(error.message || "Failed to delete category");
    }
  };

  const handleDropdownClick = async (id) => {
    // Toggle dropdown for the specific category
    if (activeDropdown === id) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(id);
      setLoading(true);
      setErrorMessage("");

      try {
        // Fetch sub-categories for the selected category
        const response = await fetch(
          `http://localhost:5000/api/v1/sub-category/by-category-id/${id}`
        );
        const data = await response.json();
        console.log(data);

        // Check if the data is successful and has sub-categories
        if (data.success && data.data && data.data.length > 0) {
          setSubCategories(data.data); // Use data.data to get the array of sub-categories
        } else {
          setSubCategories([]); // Empty array if no sub-categories
          setErrorMessage("No sub-categories available.");
        }
      } catch (error) {
        setErrorMessage("Failed to load sub-categories.");
      } finally {
        setLoading(false); // Stop loader after fetch
      }
    }
  };

  // for subcategory view
  const openModal = (subcategory) => {
    setSelectedSubCategory(subcategory);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedSubCategory(null);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Categories
        </h2>
        <div className="flex items-center gap-2">
          <SearchBarBlog placeholder="Search by name" onSearch={handleSearch} />
          <button
            onClick={openAddCategoryModal}
            className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
          >
            + Add Category
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full text-sm sm:text-base table-auto">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Image</th>
                <th className="pb-4 font-medium">Name</th>
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Created At</th>
                <th className="pb-4 font-medium">Updated At</th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentCategories.map((category) => (
                <React.Fragment key={category._id}>
                  <tr className="border-b border-gray-100 text-[12px]">
                    <td className="py-4 text-gray-600 w-16 px-2">
                      <img
                        src={`${BaseURL}${category?.image}`}
                        alt={category.title}
                        className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => handleImageClick(category?.image)}
                      />
                    </td>
                    <td className="py-4 text-gray-600 px-2">{category.name}</td>
                    <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">
                      {category.description}
                    </td>
                    <td className="py-4 text-gray-600">
                      {formatDate(category.createdAt)}
                    </td>
                    <td className="py-4 text-gray-600">
                      {formatDate(category.updatedAt)}
                    </td>
                    <td className="py-4 flex items-center">
                      <button
                        onClick={() => openViewModal(category)}
                        className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category._id)}
                        className="ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                      >
                        Delete
                      </button>
                      <button
                        onClick={() => openSubCategoryModal(category)}
                        className="ml-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                      >
                        + Subcategory
                      </button>

                      <button
                        onClick={() => handleDropdownClick(category._id)}
                        className="flex items-center space-x-2 px-2 py-1 ml-2 bg-primary border rounded-md shadow-sm text-white"
                      >
                        {activeDropdown === category._id ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronLeft className="w-4 h-4" />
                        )}
                      </button>
                    </td>
                  </tr>
                  {/* Expandable Subcategories Section */}
                  {activeDropdown === category._id && (
                    <tr>
                      <td colSpan="6" className="bg-gray-100 px-4">
                        {loading ? (
                          <div className="py-4 text-center">
                            <Loader />
                          </div>
                        ) : errorMessage ? (
                          <div className="py-4 text-center text-gray-600">
                            {errorMessage}
                          </div>
                        ) : (
                          <div className="py-4">
                            <h3 className="font-medium mb-2 text-gray-700">
                              Subcategories
                            </h3>
                            <table className="w-full text-sm sm:text-base">
                              <thead>
                                <tr className="text-left text-gray-500 border-b">
                                  <th className="py-2">Image</th>
                                  <th className="py-2">Name</th>
                                  <th className="py-2">Description</th>
                                  <th className="py-2">Created At</th>
                                  <th className="py-2">Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {subCategories.map((subCategory) => (
                                  <tr
                                    key={subCategory._id}
                                    className="border-b border-gray-100"
                                  >
                                    <td className="py-2">
                                      {subCategory.image && (
                                        <img
                                          src={`${BaseURL}${subCategory.image}`}
                                          alt={subCategory.name}
                                          className="w-12 h-12 object-cover rounded"
                                        />
                                      )}
                                    </td>
                                    <td className="py-2 text-gray-600">
                                      {subCategory.name}
                                    </td>
                                    <td className="py-2 px-2 text-gray-600 max-w-px truncate overflow-hidden whitespace-nowrap">
                                      {subCategory.description}
                                    </td>
                                    <td className="py-2 text-gray-600">
                                      {formatDate(subCategory.createdAt)}
                                    </td>

                                    <td className="py-2 text-gray-600">
                                      <button
                                        onClick={() => openModal(subCategory)}
                                        className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
                                      >
                                        View
                                      </button>

                                      {isModalOpen && (
                                        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                                          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
                                            <h2 className="text-xl font-semibold mb-4">
                                              Subcategory Details
                                            </h2>

                                            {/* Display Product Images Carousel */}
                                            <div className="mb-4 relative">
                                              {selectedSubCategory?.image
                                                ?.length ? (
                                                <>
                                                  <img
                                                    src={`${BaseURL}${selectedSubCategory.image}`}
                                                    // alt={`Product Image ${currentIndex + 1}`}
                                                    alt="blog image"
                                                    className="w-full h-40 object-contain rounded"
                                                  />
                                                </>
                                              ) : (
                                                <span>No image available</span>
                                              )}
                                            </div>

                                            {/* Display Product Name */}
                                            <div className="mb-4">
                                              <strong>Title:</strong>{" "}
                                              {selectedSubCategory?.name ||
                                                "No data"}
                                            </div>

                                            {/* Display Product Description */}
                                            <div className="mb-4 break-words">
                                              <strong>Description:</strong>
                                              {selectedSubCategory?.description ||
                                                "No data"}
                                            </div>

                                            {/* Buttons */}
                                            <div className="flex justify-end gap-2">
                                              <button
                                                onClick={closeModal}
                                                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
                                              >
                                                Close
                                              </button>
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                      <button
                                        // onClick={() =>
                                        //   openSubCategoryModal(category)
                                        // }
                                        className="ml-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
                                      >
                                        Update
                                      </button>
                                      <button
                                        // onClick={() =>
                                        //   handleDeleteCategory(category._id)
                                        // }
                                        className="ml-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
                                      >
                                        Delete
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        )}
                      </td>
                    </tr>
                  )}
                </React.Fragment>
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

      {/* View Modal */}
      {isViewModalOpen && selectedCategory && (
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
                onClick={closeViewModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              >
                Close
              </button>
              <button
                onClick={openUpdateModal}
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Update Category Modal */}
      {isUpdateCategoryModalOpen && selectedCategory && (
        <UpdateCatergory
          isOpen={isUpdateCategoryModalOpen}
          onClose={closeUpdateModal}
          categoryData={selectedCategory}
          onUpdateCategory={handleUpdateSuccess}
        />
      )}

      {/* Add SubCategory Modal */}
      {isSubCategoryModalOpen && selectedCategory && (
        <AddSubcategory
          isOpen={isSubCategoryModalOpen}
          onClose={closeSubCategoryModal}
          categoryId={selectedCategory._id}
          categoryName={selectedCategory.name}
        />
      )}

      {/* Add Category Modal */}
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

export default CategoriesTable;
