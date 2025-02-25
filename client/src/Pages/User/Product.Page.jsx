import React from "react";

//Common  Components
import TopContent from "../../Component/User/Common/TopContent"
// import PremiumCollection from "../../Component/User/Common/PremiumCollection";
import Catalog from "../../Component/User/Common/Catalog";

//Exclusive Components 
import ProductDisplay from "../../Component/User/Product/ProductDisplay";
// import Banner from "../../Component/User/Product/Banner";
import productBanner from "/User/Product/productBanner.png";





const Product = () => {
  return (
    <>
      <TopContent
        backgroundImage={productBanner}
        headingText="PRODUCTS"
        breadcrumbText="/Products"
      />
      <ProductDisplay />
      <Catalog />
      {/* <Banner />
      <PremiumCollection /> */}
    </>
  );
};
export default Product;
