import React, { useState, useEffect } from 'react';
import apples from '../images/food/apples.jpg';
import avacado from '../images/food/avocado.jpg';
import blueberries from '../images/food/blueberries.jpg';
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
        { name: "Gateway to Small-Scale Farming" , image: apples, price: 25, venue: '123 Swanston Street, Melbourne' },
        { name: 'Nutrition for Wellness', image: avacado, price: 30, venue: 'Online' },
        { name: "Beginner's Guide to Growing Your Own Vegetables", image: blueberries, price: 50, venue: 'Melbourne Convention Centre' },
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
    </div>
  );
}

export default Seminars;
