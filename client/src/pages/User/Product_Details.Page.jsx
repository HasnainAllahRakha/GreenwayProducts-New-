import React from 'react'


//Common  Components
import Catalog from '../../Component/User/Common/Catalog'
import PremiumCollection from '../../Component/User/Common/PremiumCollection'


//Exclusive Components 
import PhotosTables from '../../Component/User/Product/ProductDetails/PhotosTables'


const ProductDetails = () => {
  return (
	<>
	<PhotosTables/>
	<Catalog/>
	<PremiumCollection/>
	</>
  )
}

export default ProductDetails