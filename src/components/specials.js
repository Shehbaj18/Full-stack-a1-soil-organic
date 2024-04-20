import React, { useState, useEffect } from 'react';
import apples from '../images/food/apples.jpg';
import avacado from '../images/food/avocado.jpg';
import blueberries from '../images/food/blueberries.jpg';
import raspberries from '../images/food/raspberries.jpg';
import strawberries from '../images/food/strawberries.jpg';
import './specials.css'; // Assuming your CSS is saved in Specials.css
function Specials() {
  const [specials, setSpecials] = useState([]);

  useEffect(() => {
    // Load specials from localStorage on component mount
    const storedSpecials = JSON.parse(localStorage.getItem('specials'));
    if (storedSpecials) {
      setSpecials(storedSpecials);
    } else {
      // Define the fruit products with their image and price
      const fruitSpecials = [
        { name: 'Apple', image: apples, price: 2 },
        { name: 'Avocado', image: avacado, price: 3 },
        { name: 'Blueberries', image: blueberries, price: 5 },
        { name: 'Raspberries', image: raspberries, price: 4 },
        { name: 'Strawberries', image: strawberries, price: 3 },
        // Add other fruits here with their image and price
      ];
      setSpecials(fruitSpecials);
      localStorage.setItem('specials', JSON.stringify(fruitSpecials));
    }
  }, []);

  return (
    <div className="specials-container">
      <h1>Specials for the Week</h1>
      <p>Check out our weekly specials on fresh fruits and produce!</p>
      <div className="specials-items">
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

      {/* Additional section for growing smaller vegetables */}
      <div className="vegetable-tips">
        <h2>Tips for Growing Small Vegetables in Your Backyard</h2>
        <ul>
          <li>Choose vegetables that are suitable for small spaces, such as cherry tomatoes, lettuce, and herbs.</li>
          <li>Utilize vertical gardening techniques to maximize space, such as using trellises or hanging baskets.</li>
          <li>Consider container gardening for versatility and mobility.</li>
          <li>Opt for compact varieties of vegetables, which are specifically bred for small spaces.</li>
          <li>Ensure your backyard receives adequate sunlight for the vegetables you choose to grow.</li>
          <li>Regularly water and fertilize your plants to promote healthy growth.</li>
          <li>Practice crop rotation to maintain soil fertility and prevent disease.</li>
          <li>Keep an eye out for pests and diseases, and take appropriate measures to control them.</li>
          <li>Harvest your vegetables regularly to encourage continuous production.</li>
        </ul>
      </div>
    </div>
  );
}

export default Specials;
