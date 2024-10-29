import React, { useState, useEffect } from "react";
import { X } from "lucide-react"; // Using lucide-react for the close icon
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import AddBlog from "./modals/AddBlog";
import { ChevronDown } from "lucide-react";

// ImageModal Component
const ImageModal = ({ imageUrl, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative max-w-4xl max-h-[90vh] mx-4">
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
        >
          <X size={20} />
        </button>
        <img
          src={imageUrl}
          alt="Enlarged view"
          className="max-w-full max-h-[85vh] object-contain rounded-lg"
        />
      </div>
    </div>
  );
};

const BlogsTables = () => {
  const baseURL = "http://localhost:5000";
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImage, setSelectedImage] = useState(null); // New state for modal
  const [isBlogAddModalOpen, setIsBlogAddModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [showStatusDropdown, setShowStatusDropdown] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const blogsPerPage = 10;

  const fetchBlog = async () => {
    try {
      const response = await fetch(`${baseURL}/api/v1/blog`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setBlogs(json.data);
      console.log("Fetched blogs:", json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch blog:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log("Fetching blogs...");
    fetchBlog();
  }, []);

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

  // Function to handle image click
  const handleImageClick = (imageUrl) => {
    setSelectedImage(`${baseURL}${imageUrl}`);
  };

  const openAddBlogModal = () => {
    setIsBlogAddModalOpen(true);
  };
  const closeAddBlogModal = () => {
    setIsBlogAddModalOpen(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  //For updating blog status
  const updateProductStatus = async (blogId, isActive) => {
    // Convert boolean to string to match Postman format
    const isActiveString = String(isActive);

    console.log("Updating product status with:", {
      blogId,
      isActive: isActiveString, // Now sending "true" or "false" as string
    });

    try {
      const response = await fetch(
        `http://localhost:5000/api/v1/blog/${blogId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            isActive: isActiveString, // Send as string instead of boolean
          }),
        }
      );

      console.log(
        "Request body:",
        JSON.stringify({ isActive: isActiveString })
      );

      if (!response.ok) {
        throw new Error("Failed to update blog status");
      }

      const data = await response.json();
      console.log("Response data:", data);

      // Call the callback to update the UI
      fetchBlog();
    } catch (error) {
      console.error("Error updating blog status:", error);
    }
  };

  // Filter blogs based on status first
  const filteredBlogsStatus = blogs.filter((blog) => {
    if (statusFilter === "all") return true; // Show all if filter is 'all'
    return blog.isActive == statusFilter; // Otherwise, filter by status
  });

  // Then filter by name search term
  const filteredBlogs = filteredBlogsStatus.filter((blog) =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

  const openModal = (blog) => {
    setSelectedBlog(blog);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBlog(null);
  };
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % selectedBlog.image.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prevIndex) =>
        (prevIndex - 1 + selectedBlog.image.length) % selectedBlog.image.length
    );
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">
          Blogs
        </h2>
        <div className="flex items-center gap-2">
          <SearchBarBlog
            placeholder="Search by title..."
            onSearch={handleSearch}
          />
          <button
            onClick={openAddBlogModal}
            className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
          >
            + Create Blog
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
                <th className="pb-4 font-medium">Title</th>
                <th className="pb-4 font-medium">Content</th>
                <th className="pb-4 font-medium">Author</th>
                <th className="pb-4 font-medium">Created At</th>
                <th className="pb-4 font-medium">
                  <div className="flex items-center space-x-2">
                    Status
                    <div className="relative inline-block px-1">
                      <button
                        onClick={() =>
                          setShowStatusDropdown(!showStatusDropdown)
                        }
                        className="flex items-center space-x-2 px-2 py-1 bg-white border rounded-md shadow-sm hover:bg-gray-50"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </button>

                      {showStatusDropdown && (
                        <div className="absolute z-10 mt-2 w-28 bg-white border rounded-md shadow-lg">
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter("all");
                              setShowStatusDropdown(false);
                              setCurrentPage(1);
                            }}
                          >
                            Show All
                          </div>

                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter(true);
                              setShowStatusDropdown(false);
                              setCurrentPage(1);
                            }}
                          >
                            Active
                          </div>
                          <div
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setStatusFilter(false);
                              setShowStatusDropdown(false);
                              setCurrentPage(1);
                            }}
                          >
                            Inactive
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </th>
                <th className="pb-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentBlogs.map((blog) => (
                <tr
                  key={blog.id}
                  className="border-b border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600 w-16 px-2">
                    <img
                      src={`${baseURL}${blog?.image}`}
                      alt={blog.title}
                      className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => handleImageClick(blog?.image)}
                    />
                  </td>
                  <td className="py-4 text-gray-600 font-semibold">
                    {blog.title}
                  </td>
                  <td className="py-4 px-2 text-gray-600 max-w-px truncate overflow-hidden whitespace-nowrap">
                    {blog.content}
                  </td>
                  <td className="py-4 text-gray-600">
                    {blog.author?.fullName}
                  </td>
                  <td className="py-4 text-gray-600">
                    {formatDate(blog.createdAt)}
                  </td>
                  <td className="py-8 flex items-center">
                    <div
                      className={`w-2.5 h-2.5 rounded-full mr-2 ${
                        blog.isActive ? "bg-green-500" : "bg-red-500"
                      }`}
                    ></div>
                    <select
                      value={blog.isActive ? "Active" : "Inactive"}
                      onChange={(e) => {
                        const newStatus = e.target.value;
                        console.log("Selected status:", newStatus);
                        updateProductStatus(blog._id, newStatus === "Active");
                      }}
                      className="bg-white border border-gray-300 rounded p-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option
                        value={blog.isActive ? "Active" : "Inactive"}
                        disabled
                      >
                        {blog.isActive ? "Active" : "Inactive"}
                      </option>
                      {blog.isActive ? (
                        <option value="Inactive" className="font-bold">
                          Inactive
                        </option>
                      ) : (
                        <option value="Active" className="font-bold">
                          Active
                        </option>
                      )}
                    </select>
                  </td>
                  <td className="py-4">
                    <button
                      onClick={() => openModal(blog)}
                      className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors mr-2" // Add a right margin here
                    >
                      View
                    </button>
                    <button
                      // onClick={() => openModal(blog)}
                      className="px-3 py-1 bg-primary text-white rounded transition-colors"
                    >
                      Update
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
          Showing {indexOfFirstBlog + 1} to{" "}
          {Math.min(indexOfLastBlog, filteredBlogs.length)} of{" "}
          {filteredBlogs.length} blogs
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
            <h2 className="text-xl font-semibold mb-4">Blog Details</h2>

            {/* Display Product Images Carousel */}
            <div className="mb-4 relative">
              {selectedBlog?.image?.length ? (
                <>
                  <img
                    src={`${baseURL}${selectedBlog.image}`}
                    // alt={`Product Image ${currentIndex + 1}`}
                    alt="blog image"
                    className="w-full h-40 object-contain rounded"
                  />
                  {/* <button
										onClick={handlePrev}
										className="absolute top-1/2 left-2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full"
									>
										❮
									</button>
									<button
										onClick={handleNext}
										className="absolute top-1/2 right-2 transform -translate-y-1/2 bg-primary text-white p-2 rounded-full"
									>
										❯
									</button> */}
                  {/* <div className="flex justify-center mt-2">
										{selectedBlog.image.map((_, index) => (
											<div
												key={index}
												className={`h-2 w-2 rounded-full mx-1 cursor-pointer ${
													currentIndex === index ? "bg-primary" : "bg-gray-300"
												}`}
												onClick={() => setCurrentIndex(index)}
											/>
										))}
									</div> */}
                </>
              ) : (
                <span>No image available</span>
              )}
            </div>

            {/* Display Product Name */}
            <div className="mb-4">
              <strong>Title:</strong> {selectedBlog?.title || "No data"}
            </div>

            {/* Display Product Description */}
            <div className="mb-4 break-words">
              <strong>Content:</strong>
              {selectedBlog?.content || "No data"}
            </div>

            {/* Display Product Category */}
            <div className="mb-4">
              <strong>Author:</strong>{" "}
              {selectedBlog?.author?.fullName || "No data"}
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

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}

      {isBlogAddModalOpen && (
        <AddBlog
          isOpen={isBlogAddModalOpen}
          onClose={closeAddBlogModal}
          onAddBlog={() => {
            fetchBlog(); // Refresh blog list
            closeAddBlogModal();
          }}
        />
      )}
    </div>
  );
};

export default BlogsTables;
