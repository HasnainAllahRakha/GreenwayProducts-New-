import React from 'react';
import { useParams } from 'react-router-dom';
import TopContent from '../../ReuseableComponents/TopContent';
import ProductCategoryShow from '../../../assets/ProductCategoryShow.png';
import Catalog from '../../ReuseableComponents/Catalog';
import ProductCards from './ProductCards';
import Category from '../../../components/ReuseableComponents/Category'
import TrolleyWingers from '../../../assets/TrolleyWringers.png'
const items = [
	{ img: TrolleyWingers, alt: "Mops", title: "Mops" },
	{ img: TrolleyWingers, alt: "Wingers Mop Buckets", title: "Wingers Mop Buckets" },
	{ img: TrolleyWingers, alt: "Brooms", title: "Brooms" },
	{ img: TrolleyWingers, alt: "Cleaning Cloths", title: "Cleaning Cloths" },
	{ img: TrolleyWingers, alt: "Detergents", title: "Detergents" },
];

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
    <Category items={items} shouldDisplay={true}/>
    <ProductCards headingText={name}/>
    <Catalog/>
    </>
  );
};

export default CategoryShow;
