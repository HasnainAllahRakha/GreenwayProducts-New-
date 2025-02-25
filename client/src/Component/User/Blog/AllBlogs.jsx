import React, { useState, useEffect } from "react";
import BlogCard from "./BlogCard";
import Loader from "../Common/Loader";
import SearchBarBlog from "./Common/SearchBarBlog";
import { blogsUrl } from "../../../Urls";
import config from "../../../Config/config";

const AllBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6; // Changed to 6 for better grid display (3 rows of 2)

  const fetchBlog = async () => {
    try {
      const response = await fetch(blogsUrl, {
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
      setFilteredBlogs(json.data);
      setLoading(false);
    } catch (error) {
      console.error("Failed to fetch blog:", error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);
  const totalPages = Math.ceil(filteredBlogs.length / blogsPerPage);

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

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      setFilteredBlogs(blogs);
    } else {
      const filtered = blogs.filter((blog) =>
        blog.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredBlogs(filtered);
      setCurrentPage(1);
    }
  };

  return (
    <div className="isolate_container">
      {/* Search Bar */}
      <div className="max-w-[1200px] mx-auto flex justify-end mb-6">
        <SearchBarBlog placeholder="Search for blogs" onSearch={handleSearch} />
      </div>

      {loading ? (
        <Loader />
      ) : (
        <>
          {/* Blog Grid */}
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {currentBlogs.length > 0 ? (
                currentBlogs.map((blog) => (
                  <BlogCard
                    key={blog._id}
                    image={`${blog?.image}`}
                    heading={blog.title}
                    description={blog.content}
                    blogId={blog._id}
                  />
                ))
              ) : (
                <div className="col-span-2 text-center py-8 text-gray-500 capitalize heading font-black" >
                  No blogs Available
                </div>
              )}
            </div>

            {/* Pagination */}
            <div className="flex justify-between items-center mt-8 bg-gray-100 p-4 rounded-md">
              <div className="text-text font-regular pl-4 md:pl-7 text-sm md:text-base">
                Showing Blogs {blogs.length ? indexOfFirstBlog + 1 : 0} to{" "}
                {Math.min(indexOfLastBlog, filteredBlogs.length)} of{" "}
                {filteredBlogs.length}
              </div>

              <div className="flex items-center space-x-2 ml-auto">
                {currentPage > 1 && (
                  <button
                    onClick={() => handlePageClick(currentPage - 1)}
                    className="flex items-center justify-center w-10 h-10 bg-white text-primary border border-gray-400 rounded-lg cursor-pointer hover:bg-gray-200 transition duration-300"
                  >
                    ❮
                  </button>
                )}

                {getPaginationNumbers().map((number) => (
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
                    className="flex items-center justify-center w-10 h-10 bg-white text-primary border border-gray-400 rounded-lg cursor-pointer hover:bg-gray-200 transition duration-300"
                  >
                    ❯
                  </button>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AllBlogs;
