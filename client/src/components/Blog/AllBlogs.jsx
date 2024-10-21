import React, { useState, useEffect } from "react";
import BlogCard from "./BlogCard";
import Loader from "../ReuseableComponents/Loader";
import SearchBarBlog from "../ReuseableComponents/SearchBarBlog";

const AllBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]); // New state for filtered blogs
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 5; // Number of blogs to display per page

  const BaseURL = "http://localhost:5000";

  const fetchBlog = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/v1/blog`, {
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
      setFilteredBlogs(json.data); // Initialize filtered blogs with all blogs
      console.log("I am here in blog api call");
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

  // State for pagination
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog); // Use filtered blogs

  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage); // Based on filtered blogs

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPaginationNumbers = () => {
    const paginationNumbers = [];
    if (totalPages <= 2) {
      for (let i = 1; i <= totalPages; i++) {
        paginationNumbers.push(i);
      }
    } else {
      if (currentPage > 1) {
        paginationNumbers.push(currentPage - 1);
      }
      paginationNumbers.push(currentPage);
      if (currentPage < totalPages) {
        paginationNumbers.push(currentPage + 1);
      }
    }
    return paginationNumbers;
  };

  const paginationNumbers = getPaginationNumbers();

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      setFilteredBlogs(blogs); // Reset to all blogs if search term is empty
    } else {
      const filtered = blogs.filter((blog) =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBlogs(filtered);
      setCurrentPage(1); // Reset to first page after search
    }
  };

  return (
    <div className="container mx-auto py-10 px-4">
      {/* Search Bar */}
      <div className="flex flex-row items-end justify-end mb-6">
        <SearchBarBlog
          placeholder="Search for blogs"
          onSearch={handleSearch}
        />
      </div>

      {/* Loader */}
      {loading ? (
        <Loader />
      ) : (
        <>
          {/* Blog List */}
          <div className="grid grid-cols-1 xl:grid-cols-1 gap-6">
            {currentBlogs.length > 0 ? (
              currentBlogs.map((blog, index) => (
                <BlogCard
                  key={index}
                  image={`${BaseURL}${blog?.image}`}
                  heading={blog.title}
                  description={blog.content}
                />
              ))
            ) : (
              <div>No blogs found</div>
            )}
          </div>

          {/* Pagination */}
          <div className="flex justify-between items-center mt-8 bg-gray-100 p-4 rounded-md">
            <div className="text-text font-regular pl-4 md:pl-7 text-sm md:text-base">
              Showing Blogs {indexOfFirstBlog + 1} to{" "}
              {Math.min(indexOfLastBlog, filteredBlogs.length)} of{" "}
              {filteredBlogs.length}
            </div>

            <div className="flex items-center space-x-2 ml-auto">
              {paginationNumbers.map((number) => (
                <button
                  key={number}
                  onClick={() => handlePageClick(number)}
                  className={`flex items-center justify-center w-10 h-10 border rounded-lg cursor-pointer transition duration-300 ${
                    currentPage === number
                      ? "bg-primary text-white border-primary"
                      : "bg-white text-primary border-gray-400 hover:bg-gray-200"
                  }`}
                >
                  {number}
                </button>
              ))}
              {currentPage < totalPages && (
                <button
                  onClick={() => handlePageClick(currentPage + 1)}
                  className="flex items-center justify-center w-10 h-10 bg-white text-primary border border-gray-400 rounded-lg cursor-pointer hover:bg-gray-200 transition duration-300 ml-2"
                >
                  <span className="text-md">❯</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AllBlogs;
