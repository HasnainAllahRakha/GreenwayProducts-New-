import React, { useState } from "react";

//Common  Components
import TopContent from "../../Component/User/Common/TopContent";

//Exclusive Components 
import AllBlogs from "../../Component/User/Blog/AllBlogs";

//Images
import BlogBG from "/User/Blog/BlogBG.png";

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
