import React, { useState } from "react";
import Blog1 from "../../assets/Blog1.png";
import Blog2 from "../../assets/Blog2.png";
import Blog3 from "../../assets/Blog3.png";
import Blog4 from "../../assets/Blog4.png";
import BlogCard from "./BlogCard";

const AllBlogs = () => {
	const blogs = [
		{
			image: Blog1,
			heading: "Top Quality Cleaning Products",
			description:
				"Discover the best cleaning products in our latest blog post.",
		},
		{
			image: Blog2,
			heading: "Cleaning Tips for Every Home",
			description: "Learn the best cleaning tips to keep your home spotless.",
		},
		{
			image: Blog3,
			heading: "Eco-Friendly Cleaning",
			description: "Check out our eco-friendly products for a greener clean.",
		},
		{
			image: Blog4,
			heading: "Organize Your Cleaning Supplies",
			description: "Discover how to keep your cleaning supplies organized.",
		},
		{
			image: Blog1,
			heading: "Top Quality Cleaning Products",
			description:
				"Discover the best cleaning products in our latest blog post.",
		},
		{
			image: Blog2,
			heading: "Cleaning Tips for Every Home",
			description: "Learn the best cleaning tips to keep your home spotless.",
		},
		{
			image: Blog3,
			heading: "Eco-Friendly Cleaning",
			description: "Check out our eco-friendly products for a greener clean.",
		},
		{
			image: Blog4,
			heading: "Organize Your Cleaning Supplies",
			description: "Discover how to keep your cleaning supplies organized.",
		},
		{
			image: Blog1,
			heading: "Top Quality Cleaning Products",
			description:
				"Discover the best cleaning products in our latest blog post.",
		},
		{
			image: Blog2,
			heading: "Cleaning Tips for Every Home",
			description: "Learn the best cleaning tips to keep your home spotless.",
		},
		{
			image: Blog3,
			heading: "Eco-Friendly Cleaning",
			description: "Check out our eco-friendly products for a greener clean.",
		},
		{
			image: Blog4,
			heading: "Organize Your Cleaning Supplies",
			description: "Discover how to keep your cleaning supplies organized.",
		},
		// Repeat or add more blog objects as needed
	];

	// State for pagination
	const [currentPage, setCurrentPage] = useState(1);
	const blogsPerPage = 5; // Number of blogs to display per page

	// Get current blogs for the page
	const indexOfLastBlog = currentPage * blogsPerPage;
	const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
	const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);

	// Calculate total pages
	const totalPages = Math.ceil(blogs.length / blogsPerPage);

	// Handle page change
	const handlePageClick = (pageNumber) => {
		setCurrentPage(pageNumber);
		window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll to the top smoothly
	};

	// Calculate page numbers to show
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

	return (
		<div className="container mx-auto py-10 px-4">
			{/* Blog List */}
			<div className="grid grid-cols-1 xl:grid-cols-1 gap-6">
				{currentBlogs.map((blog, index) => (
					<BlogCard
						key={index}
						image={blog.image}
						heading={blog.heading}
						description={blog.description}
					/>
				))}
			</div>

			{/* Dynamic Pagination Controls */}
			<div className="flex justify-between items-center mt-8 bg-gray-100 p-4 rounded-md">
				<div className="text-text font-regular pl-4 md:pl-7 text-sm md:text-base">
					Showing Blogs {indexOfFirstBlog + 1} to{" "}
					{Math.min(indexOfLastBlog, blogs.length)} of {blogs.length}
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
							<span className="text-md">❯</span> {/* Next Arrow */}
						</button>
					)}
				</div>
			</div>
		</div>
	);
};

export default AllBlogs;
