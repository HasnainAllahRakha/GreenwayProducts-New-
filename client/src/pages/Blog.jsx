import React, { useState } from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import BlogCard from "../components/Blog/BlogCard";
import machine from "../assets/machine.png";

import AllBlogs from "../components/Blog/AllBlogs";

const Blog = () => {
	// Sample blog dat
	return (
		<>
			{/* Top Content Section */}
			<TopContent
				headingText={"Blog"}
				breadcrumbText={"Home/Blog"}
				backgroundImage={machine}
			/>

			{/* Blog Lst */}
			<AllBlogs />
		</>
	);
};

export default Blog;
