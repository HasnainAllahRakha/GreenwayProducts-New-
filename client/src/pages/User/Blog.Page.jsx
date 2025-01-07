import React, { useState } from "react";
import TopContent from "../../Component/User/Common/TopContent";
import BlogBG from "/User/Blog/BlogBG.png";
import AllBlogs from "../../Component/User/Blog/AllBlogs";

const Blog = () => {
	return (
		<>
			{/* Top Content Section */}
			<TopContent
				headingText={"BLOGS"}
				breadcrumbText={"/Blogs"}
				backgroundImage={BlogBG}
			/>

			{/* Pass the searchTerm to AllBlogs */}
			<AllBlogs />
		</>
	);
};

export default Blog;
