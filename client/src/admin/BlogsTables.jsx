import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { X } from "lucide-react"; // Using lucide-react for the close icon
import Loader from "../components/ReuseableComponents/LoaderAdmin";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";
import AddBlog from "./modals/AddBlog";
import { ChevronDown, Trash2Icon, EyeIcon, Pen } from "lucide-react";
import noimage from "../assets/noimage.png";
import UpdateBlogModal from "./modals/UpdateBlogModal";
import { fetchUserPermissions } from "../redux/reducers/userRoleSlice";
import config from "../config/config";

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
  const [imgError, setImgError] = useState(false);
  const token = localStorage.getItem("token");
  const [isUpdateBlogModalOpen, setIsUpdateBlogModalOpen] = useState(false);
  const { permissions, isLoading, error } = useSelector(
    (state) => state.userPermissions
  );
  const url = import.meta.env.VITE_GREENWAY_URL;
  // console.log("Env url is", url);
  // console.log("Url is :", config.baseUrl);
  const blogsPerPage = 10;

  const fetchBlog = async () => {
    try {
      const response = await fetch(`${config.baseUrl}/api/v1/blog`, {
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
      // console.log("Fetched blogs:", json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch blog:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    // console.log("Fetching blogs...");
    fetchUserPermissions();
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
    setSelectedImage(`${config.baseUrl}${imageUrl}`);
  };
  // console.log("Log", permissions.permissions.blog.statusChange);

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
  const updateBlogStatus = async (blogId, isActive) => {
    // Convert boolean to string to match Postman format
    const isActiveString = String(isActive);

    // console.log("Updating blog status with:", {
    // 	blogId,
    // 	isActive: isActiveString, // Now sending "true" or "false" as string
    // });

    try {
      const response = await fetch(`${config.baseUrl}/api/v1/blog/${blogId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          isActive: isActiveString, // Send as string instead of boolean
        }),
      });

      // console.log(
      // 	"Request body:",
      // 	JSON.stringify({ isActive: isActiveString })
      // );

      if (!response.ok) {
        throw new Error("Failed to update blog status");
      }

      const data = await response.json();
      // console.log("Response data:", data);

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
    // console.log(blog.content);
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

  const openUpdateModal = (blog) => {
    setSelectedBlog(blog); // Set the selected blog data
    // console.log(blog.content);
    setIsUpdateBlogModalOpen(true); // Open the update modal
  };
  const closeUpdateModal = () => {
    setIsUpdateBlogModalOpen(false);
    setSelectedBlog(null); // Clear selected blog data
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
          {permissions.permissions?.blog?.create && (
            <button
              onClick={openAddBlogModal}
              className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors"
            >
              + Create Blog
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
                <th className="pb-4 font-medium">Title</th>
                <th className="pb-4 font-medium">Content</th>
                <th className="pb-4 font-medium">Author</th>
                <th className="pb-4 font-medium">Created At</th>

                <th className="pb-4 font-medium">
                  <div className="flex items-center justify-center space-x-2">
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
                        <div
                          className="fixed z-50 bg-white border rounded-md shadow-lg"
                          style={{
                            top: "auto",
                            left: "auto",
                            transform: "translateY(8px)",
                            minWidth: "112px", // w-28 equivalent
                          }}
                        >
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
                  className="border-b text-center border-gray-100 text-[12px]"
                >
                  <td className="py-4 text-gray-600 w-16 px-2">
                    <img
                      src={blog?.image ? `${blog.image}` : noimage}
                      alt={blog.title || "No image"}
                      className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      // onClick={() => handleImageClick(blog?.image)}
                      onError={(e) => {
                        e.target.src = noimage;
                      }}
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

                  <td className="py-4">
                    <div className="flex items-center justify-center">
                      <div className="flex items-center">
                        <div
                          className={`w-2.5 h-2.5 rounded-full ${
                            blog.isActive ? "bg-green-500" : "bg-red-500"
                          } ${
                            !permissions.permissions.blog?.statusChange
                              ? "mr-0"
                              : "mr-2"
                          }`}
                        ></div>
                        {permissions.permissions.blog?.statusChange && (
                          <select
                            value={blog.isActive ? "Active" : "Inactive"}
                            onChange={(e) => {
                              const newStatus = e.target.value;
                              // console.log("Selected status:", newStatus);
                              updateBlogStatus(
                                blog._id,
                                newStatus === "Active"
                              );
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
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="py-4">
                    <button
                      onClick={() => openModal(blog)}
                      className="px-3 py-1 text-orange-500 rounded hover:bg-orange-600 hover:text-white transition-colors mr-2" // Add a right margin here
                    >
                      <EyeIcon className="w-5 h-5" />
                    </button>
                    {permissions.permissions.blog.update && (
                      <button
                        onClick={() => openUpdateModal(blog)} // Pass blog data to openUpdateModal
                        className="px-3 py-1 text-primary hover:bg-primary hover:text-white rounded transition-colors"
                      >
                        <Pen className="w-5 h-5" />
                      </button>
                    )}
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
                    src={`${selectedBlog.image}`}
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
      {isUpdateBlogModalOpen && (
        <UpdateBlogModal
          isOpen={isUpdateBlogModalOpen}
          onClose={closeUpdateModal}
          blogData={selectedBlog} // Pass selected blog data to modal
          fetchBlog={fetchBlog} // Pass the fetchBlog function to modal
        />
      )}
    </div>
  );
};

export default BlogsTables;
