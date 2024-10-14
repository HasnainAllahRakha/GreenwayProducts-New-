import React, { useState } from 'react';
import '../index.css';

export function Category() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const items = [
    {
      img: 'abs.jfif',
      alt: 'Mops',
      title: 'Mops',
    },
    {
      img: 'cde.jpeg',
      alt: 'Wingers Mop Buckets',
      title: 'Wingers Mop Buckets',
    },
    {
      img: 'cde.jpeg',
      alt: 'Wingers Mop Buckets',
      title: 'Wingers Mop Buckets',
    },
    {
      img: 'abs.jfif',
      alt: 'Cleaning Cloths',
      title: 'Cleaning Cloths',
    },
    
    
  ];

  const moveLeft = () => {
    setCurrentIndex((prevIndex) => (prevIndex > 0 ? prevIndex - 1 : items.length - 1));
  };

  const moveRight = () => {
    setCurrentIndex((prevIndex) => (prevIndex < items.length - 1 ? prevIndex + 1 : 0));
  };

  return (
    <div className="text">
      <h2>Our Categories</h2>
      <div className="carousel-container">
        <button className="carousel-btn left" onClick={moveLeft}>&#10094;</button>
        <div className="carousel-wrapper">
          {items.map((item, index) => (
            <div
              className={`carousel-item ${index === currentIndex ? 'active' : ''}`}
              key={index}
            >
              <img src={item.img} alt={item.alt} />
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
        <button className="carousel-btn right" onClick={moveRight}>&#10095;</button>
      </div>
    </div>
  );
}

export default Category;
