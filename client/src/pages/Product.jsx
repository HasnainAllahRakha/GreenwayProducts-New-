import React from "react";
import TopContent from "../components/ReuseableComponents/TopContent";
import productBanner from "../assets/productBanner.png";
import Carousel from "../components/ProductPage/carousel";

const Product = () => {
	return (
		<>
		<TopContent
        backgroundImage={productBanner}
        headingText="PRODUCTS"
        breadcrumbText="Home/Products"
      />
	  <Carousel/>
		</>
	);
};
export default Product;
