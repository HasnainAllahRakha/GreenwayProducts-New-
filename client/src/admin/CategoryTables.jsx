import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/LoaderAdmin";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import noimage from "../assets/noimage.png";
import AddSubcategory from "../admin/modals/AddSubCategory";
import AddCategory from "../admin/modals/AddCategory";
import UpdateCatergory from "../admin/modals/UpdateCatergory";
import { toast } from "react-toastify";
import { fetchUserPermissions } from "../redux/reducers/userRoleSlice";
import { useSelector } from "react-redux";
import { Pen } from "lucide-react";
import config from "../config/config";
import {
  ChevronDown,
  ChevronRight,
  Trash2Icon,
  Eye,
  CornerLeftDown,
} from "lucide-react";
import UpdateSubCategory from "./modals/UpdateSubCategory";

const CategoriesTable = () => {
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [subCategoryloading, setsubCategoryLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const categoriesPerPage = 10;

  // Modal states
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [isSubCategoryModalOpen, setIsSubCategoryModalOpen] = useState(false);
  const [isAddCategoryModalOpen, setIsAddCategoryModalOpen] = useState(false);
  const [showSubCategoryButton, setShowSubCategoryButton] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState(null);
  const [errorMessage, setErrorMessage] = useState(""); // Error message state
  const [imgError, setImgError] = useState(false);
  const [isUpdateCategoryModalOpen, setIsUpdateCategoryModalOpen] =
    useState(false);
  const [isUpdateSubCategoryModalOpen, setIsUpdateSubCategoryModalOpen] =
    useState(false);

  const [statusFilter, setStatusFilter] = useState("all");
  const token = localStorage.getItem("token");
  const { permissions, isLoading, error } = useSelector(
    (state) => state.userPermissions
  );
  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${config.baseUrl}/api/v1/category`);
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
    fetchUserPermissions();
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
    1;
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

  const openUpdateModal = (category) => {
    setIsViewModalOpen(false);
    setSelectedCategory(category);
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

  const openUpdateSubCategoryModal = (subCategory) => {
    if (!selectedCategory) {
      console.error("Cannot open update modal. Selected category is null.");
      return;
    }
    setSelectedSubCategory(subCategory);
    setIsUpdateSubCategoryModalOpen(true);
  };
  

  const closeUpdateSubCategoryModal = () => {
    setSelectedSubCategory(null);
    setIsUpdateSubCategoryModalOpen(false);
  };

  const handleUpdateSubCategorySuccess = () => {
    // Refresh data
    //fetchCategories();
    closeUpdateSubCategoryModal();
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
        `${config.baseUrl}/api/v1/category/delete/${categoryId}`,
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
      fetchCategories();
    } catch (error) {
      // Handle error when category is in use
      toast.error(error.message || "Failed to delete category");
    }
  };

  // Handle Delete Category
  const handleDeleteSubCategory = async (categoryId) => {
    try {
      const response = await fetch(
        `${config.baseUrl}/api/v1/sub-category/delete/${categoryId}`,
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
      toast.success("Sub Category deleted successfully");
      setActiveDropdown(null);
      fetchCategories();
    } catch (error) {
      // Handle error when category is in use
      toast.error(error.message || "Failed to delete category");
    }
  };

  const handleDropdownClick = async (id, event, preventToggle = false) => {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    console.log(id);
    // Prevent toggling if preventToggle is true
    if (!preventToggle) {
      if (activeDropdown === id) {
        setActiveDropdown(null);
        setShowSubCategoryButton(false);
        return;
      }
      setSubCategories([]);
      setActiveDropdown(id);
      setShowSubCategoryButton(true);
    }

    setsubCategoryLoading(true); // Set loading to true when fetching starts
    setErrorMessage("");

    try {
      console.log(config.baseUrl);
      const response = await fetch(
        `${config.baseUrl}/api/v1/sub-category/by-category-id/${id}`
      );
      const data = await response.json();

      if (data.success && data.data && data.data.length > 0) {
        setSubCategories(data.data);
      } else {
        setSubCategories([]);
        setErrorMessage("No sub-categories available.");
      }
    } catch (error) {
      setErrorMessage("Failed to load sub-categories.");
    } finally {
      setsubCategoryLoading(false); // Set loading to false when fetching ends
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
          {permissions.permissions?.category?.create && (
            <button
              onClick={openAddCategoryModal}
              className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
            >
              + Add Category
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full text-sm sm:text-base table-auto">
            <thead>
              <tr className="text-center text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Image</th>
                <th className="pb-4 font-medium">Name</th>
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Created At</th>
                <th className="pb-4 font-medium">Updated At</th>
                <th className="pb-4 font-medium">Actions</th>
                <th className="pb-4 font-medium">SubCategory</th>
              </tr>
            </thead>
            <tbody>
              {currentCategories.map((category) => (
                <React.Fragment key={category._id}>
                  <tr className="border-b text-center border-gray-100 text-[12px]">
                    <td className="py-4 text-gray-600 w-16 px-2">
                      <img
                        src={category?.image ? `${category.image}` : noimage}
                        alt={category.title}
                        className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => handleImageClick(category?.image)}
                        onError={(e) => {
                          e.target.src = noimage; // Use default image on error
                          setImgError(true); // Mark the error
                        }}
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
                    <td className="py-8 flex items-center justify-center">
                      <button
                        onClick={() => openViewModal(category)}
                        className="px-3 py-1 mx-1 text-orange-500 hover:text-white rounded hover:bg-orange-600 transition-colors"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                      {permissions.role === "superAdmin" && (
                        <button
                          onClick={() => handleDeleteCategory(category._id)}
                          className="px-3 py-1 mx-1 text-red-500 hover:text-white rounded hover:bg-red-600 transition-colors"
                        >
                          <Trash2Icon className="w-5 h-5" />
                        </button>
                      )}
                      {permissions.role === "superAdmin" && (
                        <button
                          onClick={() => openUpdateModal(category)}
                          className="px-3 py-1 mx-1 text-blue-500 hover:text-white rounded hover:bg-blue-600 transition-colors"
                        >
                          <Pen className="w-5 h-5" />
                        </button>
                      )}
                    </td>
                    <td className="py-4">
                      <div className="flex items-center justify-center gap-2">
                        {/* Show subcategory button ONLY when this specific category is active */}
                        {activeDropdown === category._id &&
                          permissions.permissions?.subCategory?.create && (
                            <button
                              onClick={() => {
                                openSubCategoryModal(category);
                                //setActiveDropdown(null);
                              }}
                              className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors flex items-center gap-1"
                            >
                              <CornerLeftDown className="w-4 h-4" />{" "}
                              {/* Removed mt-2 */}
                              <span>Add</span>
                            </button>
                          )}
                        <button
                          type="button"
                          onClick={() => handleDropdownClick(category._id)}
                          className="px-2 py-1 bg-primary border rounded-md shadow-sm text-white"
                        >
                          {activeDropdown === category._id ? (
                            <ChevronDown className="w-4 h-4" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </td>
                  </tr>
                  {/* Expandable Subcategories Section */}
                  {/* Expandable Subcategories Section */}
                  {activeDropdown === category._id && (
                    <tr>
                      <td colSpan="7" className="bg-gray-50">
                        <div
                          className="py-2 px-8 border-l-4 border-primary overflow-y-auto"
                          style={{ maxHeight: "400px" }}
                        >
                          <h3 className="text-[13px] font-medium mb-2 text-primary flex items-center">
                            <span className="mr-2">Subcategories</span>

                            <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-[11px]">
                              {subCategories.length}
                            </span>
                          </h3>
                          {subCategoryloading ? (
                            <div className="flex justify-center items-center py-4">
                              <Loader />
                            </div>
                          ) : (
                            <table className="w-full text-[11px]">
                              <thead>
                                <tr className="text-center text-gray-500 border-b">
                                  <th className="py-1.5">Image</th>

                                  <th className="py-1.5">Name</th>
                                  <th className="py-1.5">Description</th>
                                  <th className="py-1.5">Created At</th>
                                  <th className="py-1.5">Actions</th>
                                </tr>
                              </thead>
                              <tbody>
                                {subCategories.map((subCategory) => (
                                  <tr
                                    key={subCategory._id}
                                    className="border-b border-gray-100 hover:bg-gray-50/50 text-center" // Added hover effect
                                  >
                                    <td className="py-1.5">
                                      {subCategory.image && (
                                        <div className="flex items-center justify-center">
                                          <img
                                            src={`${subCategory.image}`}
                                            alt={subCategory.name}
                                            className="w-10 h-10 object-fit rounded"
                                            onError={(e) => {
                                              e.target.src = noimage;
                                            }}
                                          />
                                        </div>
                                      )}
                                    </td>
                                    <td className="py-1.5 text-gray-600">
                                      {subCategory.name}
                                    </td>
                                    <td className="py-1.5 px-2 text-gray-600 max-w-px truncate overflow-hidden whitespace-nowrap">
                                      {subCategory.description}
                                    </td>
                                    <td className="py-1.5 text-gray-600">
                                      {formatDate(subCategory.createdAt)}
                                    </td>
                                    <td className="p-4 text-center ml-0 mr-0">
                                      <div className="flex items-center justify-center gap-2">
                                        <button
                                          onClick={() => openModal(subCategory)}
                                          className="px-3 py-1 text-orange-500 hover:text-white rounded hover:bg-orange-600 transition-colors"
                                        >
                                          <Eye className="w-5 h-5" />
                                        </button>
                                        {permissions.role === "superAdmin" && (
                                          <>
                                            <button
                                              onClick={() =>
                                                openUpdateSubCategoryModal(
                                                  subCategory
                                                )
                                              }
                                              className="px-3 py-1 text-blue-500 hover:text-white rounded hover:bg-blue-600 transition-colors"
                                            >
                                              <Pen className="w-5 h-5" />
                                            </button>
                                            <button
                                              onClick={() =>
                                                handleDeleteSubCategory(
                                                  subCategory._id
                                                )
                                              }
                                              className="px-3 py-1 text-red-500 hover:text-white rounded hover:bg-red-600 transition-colors"
                                            >
                                              <Trash2Icon className="w-5 h-5" />
                                            </button>
                                          </>
                                        )}
                                      </div>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          )}
                          {/* Modal remains the same */}
                          {isModalOpen && (
                            <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
                              <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
                                <h2 className="text-xl font-semibold mb-4">
                                  Subcategory Details
                                </h2>
                                <div className="mb-4 relative">
                                  {selectedSubCategory?.image?.length ? (
                                    <img
                                      src={`${selectedSubCategory.image}`}
                                      alt="blog image"
                                      className="w-full h-40 object-contain rounded"
                                      onError={(e) => {
                                        e.target.src = noimage;
                                      }}
                                    />
                                  ) : (
                                    <span>No image available</span>
                                  )}
                                </div>
                                <div className="mb-4">
                                  <strong>Title:</strong>{" "}
                                  {selectedSubCategory?.name || "No data"}
                                </div>
                                <div className="mb-4 break-words">
                                  <strong>Description:</strong>
                                  {selectedSubCategory?.description ||
                                    "No data"}
                                </div>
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
                        </div>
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
            <img
              src={`${selectedCategory.image}`}
              // alt={`Product Image ${currentIndex + 1}`}
              alt="blog image"
              className="w-full h-40 object-contain rounded"
              onError={(e) => {
                e.target.src = noimage;
              }}
            />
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
              {/* <button
                onClick={openUpdateModal}
                className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
              >
                Update
              </button> */}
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
          fetchCategory={fetchCategories}
          //handleDropdownClick={handleDropdownClick}
        />
      )}

      {/* Add SubCategory Modal */}
      {isSubCategoryModalOpen && selectedCategory && (
        <AddSubcategory
          isOpen={isSubCategoryModalOpen}
          onClose={closeSubCategoryModal}
          categoryId={selectedCategory._id}
          handleDropdownClick={handleDropdownClick}
        />
      )}
      {isUpdateSubCategoryModalOpen && selectedSubCategory && selectedCategory &&(
        <UpdateSubCategory
          isOpen={isUpdateSubCategoryModalOpen}
          subCategory={selectedSubCategory}
          onClose={closeUpdateSubCategoryModal}
          onSuccess={handleUpdateSubCategorySuccess}
          handleDropdownClick={handleDropdownClick}
          categoryId={selectedCategory._id}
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
