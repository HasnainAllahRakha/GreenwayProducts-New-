import React, { useState } from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import BlogBG from "../assets/BlogBG.png";
import AllBlogs from "../components/Blog/AllBlogs";

const Blog = () => {
	return (
		<>
			{/* Top Content Section */}
			<TopContent
				headingText={"BLOG"}
				breadcrumbText={"Home/Blog"}
				backgroundImage={BlogBG}
			/>

			{/* Pass the searchTerm to AllBlogs */}
			<AllBlogs />
		</>
	);
};

export default Blog;
