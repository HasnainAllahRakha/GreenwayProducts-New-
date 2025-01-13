import React from 'react'


//Common  Components
import Catalog from '../../Component/User/Common/Catalog'
import PremiumCollection from '../../Component/User/Common/PremiumCollection'


//Exclusive Components 
import ProductDetail from "../../Component/User/Product/ProductDetail.component"


const ProductDetails = () => {
  return (
	<>
	<ProductDetail/>
	<Catalog/>
	<PremiumCollection/>
	</>
  )
}

export default ProductDetails