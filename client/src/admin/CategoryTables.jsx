import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";

const categoriesTables = () => {
  const BaseURL = "http://localhost:5000";
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const categoriesPerPage = 10;

  // Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedcategories, setSelectedcategories] = useState(null);

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await fetch(`${BaseURL}/api/v1/category`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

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
  const indexOfLastcategories = currentPage * categoriesPerPage;
  const indexOfFirstcategories = indexOfLastcategories - categoriesPerPage;

  // Search by categories name
  const filteredCategories = categories.filter((categories) =>
    categories.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentCategories = filteredCategories.slice(
    indexOfFirstcategories,
    indexOfLastcategories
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
  const openModal = (categories) => {
    setSelectedcategories(categories);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedcategories(null);
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">Categories</h2>
        <div className="flex items-center gap-2">
          {/* Search by categories Name */}
          <SearchBarBlog
            placeholder="Search by categories name..."
            onSearch={handleSearch}
          />
          <button className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors">
            + Add Sub categories
          </button>
        </div>
      </div>

      {/* Loading Spinner */}
      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm sm:text-base">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Id</th>
                <th className="pb-4 font-medium">Name</th>
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Created At</th>
                <th className="pb-4 font-medium">Updated At</th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentCategories.map((categories) => (
                <tr key={categories.id} className="border-b border-gray-100 text-[12px]">
                  <td className="py-4 text-gray-600 font-semibold">{categories._id}</td>
                  <td className="py-4 text-gray-600">{categories.name}</td>
                  <td className="py-4 text-gray-600 max-w-4 truncate overflow-hidden whitespace-nowrap">{categories.description}</td>
                  <td className="py-4 text-gray-600">{categories.createdAt}</td>
                  <td className="py-4 text-gray-600">{categories.updatedAt}</td>
                  <td className="py-4">
                    <button
                      onClick={() => openModal(categories)}
                      className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
                    >
                      View
                    </button>
                    <button className="ml-2 px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors">
                      + Sub categories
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
          Showing {indexOfFirstcategories + 1} to {Math.min(indexOfLastcategories, filteredCategories.length)} of {filteredCategories.length} categories
        </div>
        <div className="flex gap-2">
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${currentPage === 1 ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
          >
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white">
            {currentPage}
          </button>
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${currentPage === totalPages ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            →
          </button>
        </div>
      </div>

      {/* Modal for Viewing categories Details */}
      {isModalOpen && selectedcategories && (
        <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full max-h-[80vh] overflow-auto">
            <h2 className="text-xl font-semibold mb-4">categories Details</h2>
            <div className="mb-4">
              <strong>Name:</strong> {selectedcategories.name}
            </div>
            <div className="mb-4">
              <strong>Description:</strong> {selectedcategories.description}
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => handleUpdate(selectedcategories.id)} // Call the update handler with the categories ID
                className="px-4 py-2 bg-primary text-white rounded hover:bg-opacity-80 transition-colors"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default categoriesTables;
