import React from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import productBanner from "../assets/productBanner.png";
import ProductDisplay from "../components/ProductPage/ProductDisplay";
import Banner from "../components/ProductPage/Banner";
import Catalog from "../components/ReuseableComponents/Catalog";
import PremiumCollection from "../components/ReuseableComponents/PremiumCollection";

const Product = () => {
  return (
    <>
      <TopContent
        backgroundImage={productBanner}
        headingText="PRODUCTS"
        breadcrumbText="Home/Products"
      />
      <ProductDisplay />
      <Catalog />
      {/* <Banner />
      <PremiumCollection /> */}
    </>
  );
};
export default Product;
