import React from 'react';
import { useParams } from 'react-router-dom';
import TopContent from '../../ReuseableComponents/TopContent';
import ProductCategoryShow from '../../../assets/ProductCategoryShow.png';
import Catalog from '../../ReuseableComponents/Catalog';
import ProductCards from './ProductCards';
import Category from '../../../components/ReuseableComponents/Category'
import subCategory from '../../ReuseableComponents/subCategory'

const CategoryShow = () => {
  // Use useParams inside the component
  const { name } = useParams();

  return (
    <>
    <TopContent
      backgroundImage={ProductCategoryShow}
      headingText={name}
      breadcrumbText={`Home/Products/${name}`}
    />
    <subCategory/>
    <ProductCards headingText={name}/>
    <Catalog/>
    </>
  );
};

export default CategoryShow;
