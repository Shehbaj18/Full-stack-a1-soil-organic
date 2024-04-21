import React, { useState, useEffect } from 'react';
import apples from '../images/food/apples.jpg';
import avacado from '../images/food/avocado.jpg';
import blueberries from '../images/food/blueberries.jpg';
import raspberries from '../images/food/raspberries.jpg';
import strawberries from '../images/food/strawberries.jpg';
import './specials.css'; 

function Specials() {
  const [specials, setSpecials] = useState([]);

  useEffect(() => {
    // Check if specials  stored in local storage
    const storedSpecials = JSON.parse(localStorage.getItem('specials'));
    if (storedSpecials) {
      setSpecials(storedSpecials);
    } else {
      const fruitSpecials = [
        { name: 'Apple', image: apples, price: 2 },
        { name: 'Avocado', image: avacado, price: 3 },
        { name: 'Blueberries', image: blueberries, price: 5 },
        { name: 'Raspberries', image: raspberries, price: 4 },
        { name: 'Strawberries', image: strawberries, price: 3 },
      ];
      setSpecials(fruitSpecials);
      localStorage.setItem('specials', JSON.stringify(fruitSpecials));
    }
  }, []);

  return (
    <div className="specials-container">
      <h1>Specials for the Week</h1>
      <p>Discounts on fresh produce. Save More! </p>
      <div className="specials-items">
        {/* Map through specials and render each item */}
        {specials.map((special, index) => (
          <div className="specials-item" key={index}>
            <img src={special.image} alt={special.name} />
            <div className="item-details">
              <h4>{special.name}</h4>
              <p>Price: ${special.price}</p>
            </div>
          </div>
        ))}
      </div>      
    </div>
  );
}

export default Specials;
