import React, { useState, useEffect } from 'react';
import s1 from '../images/s1.jpg';
import nutrition from '../images/nutrition.jpg';
import s3 from '../images/s3.jpg';
import './seminars.css';

function Seminars() {
  const [seminars, setSeminars] = useState([]);

  useEffect(() => {
    // Load seminars from localStorage on component mount
    const storedSeminars = JSON.parse(localStorage.getItem('seminars'));
    if (storedSeminars) {
        setSeminars(storedSeminars);
    } else {
      // Define the fruit products with their image and price
      const seminarSpecials = [
        { name: "Gateway to Small-Scale Farming" , image: s1, price: 25, venue: '123 Swanston Street, Melbourne' },
        { name: 'Nutrition for Wellness', image: nutrition, price: 30, venue: 'Online' },
        { name: "Beginner's Guide to Growing Your Own Vegetables", image: s3, price: 50, venue: 'Melbourne Convention Centre' },
      ];
      setSeminars(seminarSpecials);
      localStorage.setItem('seminars', JSON.stringify(seminarSpecials));
    }
  }, []);

  return (
    <div className="seminars-container">
      <h1>Upcoming Seminars</h1>
      <p>Learn more about nutrition, small-scale farming and more at our seminars! </p>
      <div className="seminars-items">
        {seminars.map((seminar, index) => ( 
          <div className='seminars-item' key={index}>
            <img src={seminar.image} alt={seminar.name} />
            <div className="item-details">
              <h4>{seminar.name}</h4>
              <p>Fee: ${seminar.price}</p>
              <p>Venue: {seminar.venue}</p> 
              <button className='button'>Book Now</button>
            </div>
          </div>
        ))}
      </div>      
    <div className="vegetable-tips-container">
    <h2>Tips for Growing Vegetables at Home</h2>
    <ul>
      <li>Choose a sunny spot for your vegetable garden.</li>
      <li>Prepare the soil by loosening it and adding compost or organic matter.</li>
      <li>Select vegetables that are suitable for your climate and growing conditions.</li>
      <li>Water your vegetables regularly, especially during dry periods.</li>
      <li>Control pests and diseases by practicing good garden hygiene and using natural remedies when possible.</li>
      <li>Harvest your vegetables when they are ripe for the best flavor and nutritional value.</li>
    </ul>
  </div>
  </div>

  );
}

export default Seminars;
