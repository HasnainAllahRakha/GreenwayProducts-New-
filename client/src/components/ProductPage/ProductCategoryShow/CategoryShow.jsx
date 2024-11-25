import React, { useState } from "react";
import { useParams, useLocation } from "react-router-dom";
import TopContent from "../../ReuseableComponents/TopContent";
import ProductCategoryShow from "../../../assets/ProductCategoryShow.png";
import Catalog from "../../ReuseableComponents/Catalog";
import CategoriesProducts from "../../ReuseableComponents/CategoriesProduct";
import SubCategory from "../../ReuseableComponents/subCategory";

const CategoryShow = () => {
  const { name } = useParams();
  const location = useLocation();
  const { categoryData } = location.state || {};
  console.log("The category is",categoryData)
  console.log("The category is",categoryData._id)

  // Initialize selectedSubCategoryId with categoryData._id for initial display
  const [selectedSubCategoryId, setSelectedSubCategoryId] = useState(
    categoryData?._id
  );

  // Handler for subcategory click
  const [categoryParams, setCategoryParams] = useState({
    categoryId: categoryData?._id, // Initial category ID
    check: null, // Start without `check`
  });

  const handleSubCategoryClick = (subCategoryId) => {
    // console.log("I was clciked")
    // console.log("The field",subCategoryId);
    setCategoryParams({
      categoryId: subCategoryId,
      check: "subCategory",
    });
    
  };

  return (
    <>
      <TopContent
        backgroundImage={ProductCategoryShow}
        headingText={name}
        breadcrumbText={`Products/${name}`}
      />
      {/* Pass categoryData._id to SubCategory to fetch subcategories and handle clicks */}
      <SubCategory
        categoryId={categoryData?._id}
        onSubCategoryClick={handleSubCategoryClick}
      />
      <CategoriesProducts {...categoryParams} />

      <Catalog />
    </>
  );
};

export default CategoryShow;
