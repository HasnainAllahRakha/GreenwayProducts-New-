import React, { useState, useEffect } from "react";
import Loader from "../components/ReuseableComponents/Loader";
import SearchBarBlog from "../components/ReuseableComponents/SearchBarBlog";

const BlogsTables = () => {
  const BaseURL = "http://localhost:5000";
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(""); // New search state
  const blogsPerPage = 10; // Number of blogs to display per page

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
      setBlogs(json.data); // Assuming the response contains the blog data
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

  // Calculate the current blogs to display
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;

  // Filter blogs based on search term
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
    setSearchTerm(term); // Update search term on input change
    setCurrentPage(1); // Reset to the first page on new search
  };

  return (
    <div className="p-6 bg-white rounded-xl shadow-sm">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl sm:text-2xl font-semibold text-gray-700">Blogs</h2>
        <div className="flex items-center gap-2">
          <SearchBarBlog placeholder="Search by title..." onSearch={handleSearch} /> {/* Pass onSearch prop */}
          <button className="px-4 py-2 bg-orange-50 text-orange-500 rounded-lg hover:bg-orange-100 transition-colors">
            + Create Blog
          </button>
        </div>
      </div>

      {loading ? (
        <Loader /> // Show loader while fetching data
      ) : (
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[900px] text-sm sm:text-base">
            <thead>
              <tr className="text-left text-gray-500 border-b text-[12px]">
                <th className="pb-4 font-medium">Title</th>
                <th className="pb-4 font-medium">Content</th>
                <th className="pb-4 font-medium">Author</th>
                <th className="pb-4 font-medium">Created At</th>
              </tr>
            </thead>
            <tbody>
              {currentBlogs.map((blog) => (
                <tr key={blog.id} className="border-b border-gray-100 text-[12px]">
                  <td className="py-4 text-gray-600 font-semibold">{blog.title}</td>
                  <td className="py-4 text-gray-600 max-w-xs truncate overflow-hidden whitespace-nowrap">{blog.content}</td>
                  <td className="py-4 text-gray-600">{blog.author}</td>
                  <td className="py-4 text-gray-600">{blog.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex justify-between items-center mt-4 text-xs sm:text-sm">
        <div className="text-gray-500">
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
    </div>
  );
};

export default BlogsTables;
