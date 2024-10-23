import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";

// ImageModal Component
const ImageModal = ({ imageUrl, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="relative w-full max-w-4xl">
        <button
          onClick={onClose}
          className="absolute -top-2 -right-2 sm:-top-4 sm:-right-4 w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
        >
          <X size={16} className="sm:hidden" />
          <X size={20} className="hidden sm:block" />
        </button>
        <img
          src={imageUrl}
          alt="Enlarged view"
          className="w-full max-h-[50vh] sm:max-h-[85vh] object-contain rounded-lg"
        />
      </div>
    </div>
  );
};

const BlogsTables = () => {
  const BaseURL = "http://localhost:5000";
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const blogsPerPage = 10;

  const fetchBlog = async () => {
    try {
      const response = await fetch(`${BaseURL}/api/v1/blog`, {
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

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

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

  const handleImageClick = (imageUrl) => {
    setSelectedImage(`${BaseURL}${imageUrl}`);
  };

  return (
    <div className="p-3 sm:p-6 bg-white rounded-xl shadow-sm">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-0 mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">Blogs</h2>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
          <SearchBarBlog placeholder="Search by title..." onSearch={handleSearch} />
          <button className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors whitespace-nowrap">
            + Create Blog
          </button>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="w-full overflow-x-auto">
          {/* Mobile View */}
          <div className="sm:hidden space-y-4">
            {currentBlogs.map((blog) => (
              <div key={blog.id} className="border rounded-lg p-4 space-y-2">
                <h3 className="font-semibold text-gray-800">{blog.title}</h3>
                <p className="text-gray-600 text-sm truncate">{blog.content}</p>
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>{blog.author}</span>
                  <span>{blog.createdAt}</span>
                </div>
                <div className="flex justify-center pt-2">
                  <img
                    src={`${BaseURL}${blog?.image}`}
                    alt={blog.title}
                    className="w-24 h-24 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                    onClick={() => handleImageClick(blog?.image)}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Desktop View */}
          <table className="hidden sm:table w-full min-w-[900px]">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Title</th>
                <th className="pb-4 font-medium">Content</th>
                <th className="pb-4 font-medium">Author</th>
                <th className="pb-4 font-medium">Created At</th>
                <th className="pb-4 font-medium">Image</th>
              </tr>
            </thead>
            <tbody>
              {currentBlogs.map((blog) => (
                <tr key={blog.id} className="border-b border-gray-100 text-[12px]">
                  <td className="py-4 text-gray-600 font-semibold">{blog.title}</td>
                  <td className="py-4 text-gray-600 max-w-xs truncate">{blog.content}</td>
                  <td className="py-4 text-gray-600">{blog.author}</td>
                  <td className="py-4 text-gray-600">{blog.createdAt}</td>
                  <td className="py-4 text-gray-600">
                    <img
                      src={`${BaseURL}${blog?.image}`}
                      alt={blog.title}
                      className="w-16 h-16 object-cover rounded cursor-pointer hover:opacity-80 transition-opacity"
                      onClick={() => handleImageClick(blog?.image)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 mt-4 text-xs sm:text-sm">
        <div className="text-gray-500 text-center sm:text-left">
          Showing {indexOfFirstBlog + 1} to {Math.min(indexOfLastBlog, filteredBlogs.length)} of {filteredBlogs.length} blogs
        </div>
        <div className="flex gap-2">
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
          >
            ←
          </button>
          <button className="w-8 h-8 flex items-center justify-center rounded bg-orange-500 text-white">
            {currentPage}
          </button>
          <button
            className={`w-8 h-8 flex items-center justify-center rounded border text-gray-500 ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            →
          </button>
        </div>
      </div>

      {/* Image Modal */}
      {selectedImage && (
        <ImageModal
          imageUrl={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      )}
    </div>
  );
};

export default BlogsTables;