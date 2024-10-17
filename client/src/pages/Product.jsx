import React from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import productBanner from "../assets/productBanner.png";
import ProductDisplay from "../components/ProductPage/ProductDisplay";
import Banner from "../components/ProductPage/Banner";

const Product = () => {
  return (
    <>
      <TopContent
        backgroundImage={productBanner}
        headingText="PRODUCTS"
        breadcrumbText="Home/Products"
      />
      <Banner />
      <ProductDisplay />
    </>
  );
};
export default Product;

