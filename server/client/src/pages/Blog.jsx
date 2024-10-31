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
      <div className="flex flex-row items-end justify-end mt-20 mx-5 sm:mx-10">
      </div>

      {/* Pass the searchTerm to AllBlogs */}
      <AllBlogs/>
    </>
  );
};

export default Blog;
