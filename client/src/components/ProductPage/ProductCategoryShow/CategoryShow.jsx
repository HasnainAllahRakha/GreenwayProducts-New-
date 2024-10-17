import React from 'react';
import { useParams } from 'react-router-dom';
import TopContent from '../../ReuseableComponents/TopContent';
import ProductCategoryShow from '../../../assets/ProductCategoryShow.png';

const CategoryShow = () => {
  // Use useParams inside the component
  const { name } = useParams();

  return (
    <TopContent
      backgroundImage={ProductCategoryShow}
      headingText={name}
      breadcrumbText={`Home/Products/${name}`}
    />
  );
};

export default CategoryShow;
