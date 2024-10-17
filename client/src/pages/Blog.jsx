import React, { useState } from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import BlogCard from "../components/Blog/BlogCard";
import BlogBG from "../assets/BlogBG.png";

import AllBlogs from "../components/Blog/AllBlogs";
import SearchBarNew from "../components/ReuseableComponents/SearchBarNew.jsx";

const Blog = () => {
	// Sample blog data
	return (
		<>
			{/* Top Content Section */}
			<TopContent
				headingText={"BLOG"}
				breadcrumbText={"Home/Blog"}
				backgroundImage={BlogBG}
			/>
			<div className="flex flex-row items-end justify-end mt-20 mx-5 sm:mx-10">
				<SearchBarNew
					placeholder="Search for blogs"
					className="max-w-[100%] sm:max-w-[400px] md:max-w-[600px] lg:max-w-[800px] w-full" // Adjust widths as necessary
				/>
			</div>

			{/* Blog Lst */}
			<AllBlogs />
		</>
	);
};

export default Blog;
