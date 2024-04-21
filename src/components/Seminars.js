import React, { useState, useEffect } from 'react';
import s1 from '../images/s1.jpg';
import nutrition from '../images/nutrition.jpg';
import s3 from '../images/s3.jpg';
import './seminars.css';
import gardenImage from '../images/garden.jpg';
import potImage from '../images/pot.jpg';
import vegieImage from '../images/vegie.jpg';
import vegetableImage from '../images/vegetable.jpg';

function Seminars() {
  const [seminars, setSeminars] = useState([]);




  useEffect(() => {
    // Check for stored seminars in local storage

    const storedSeminars = JSON.parse(localStorage.getItem('seminars'));
    if (storedSeminars) {
        setSeminars(storedSeminars);
    } else {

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
        <div className = 'heading-container'>
            <h1>Vegetable Gardening for Beginners</h1>
            <h2>The Basics of Planting and Growing your Own Fresh Veggies! </h2>
        </div>
        <div className="info-container">
        <ul>
        <li>
  <h3>1. Picking the right spot!</h3>
  <p>Selecting an ideal location for your garden is pivotal for its success. Here are some key considerations: Ensure the spot receives 6 to 8 hours of sunlight daily, with adequate drainage to prevent waterlogging. Stability is essential; avoid windy areas that can damage plants or disrupt pollination. Additionally, prioritize nutrient-rich soil by incorporating organic matter. By choosing a suitable location, you set the foundation for healthy and thriving vegetable growth, ultimately maximizing your garden's productivity and enjoyment.</p>
  <img src={gardenImage} alt="Picking the right spot" class="inline-image" />
</li>

            <li>
            <h3>2. What's the right pot size?</h3>
            <p>Remember, it's wiser to take pride in a modest garden than to struggle with a sprawling one! A common mistake for beginners is overplanting, resulting in excess produce. To avoid this, plan meticulously and start small, focusing on vegetables your family enjoys. A 10' x 10' ground garden or a 4' x 4' to 4' x 8' raised bed is manageable for beginners. Larger gardens, like a 12' x 24' plot, should be approached cautiously. Remember to incorporate paths every four feet for easy access to weed and harvest without compacting the soil.</p>
            <img src={potImage} alt="Picking the right spot" class="inline-image" />

            </li>

            <li>
            <h3>3. Choosing your vegetables</h3>
            <p>For beginners, choosing easy-to-grow and productive vegetables is essential. Here are the top 10 easiest vegetables to cultivate, typically best started from seeds directly in the soil. Prioritize vegetables your family enjoys and consider their availability at local stores. Be realistic about consumption and commit to caring for your plants throughout the season, especially during peak growth periods like summer. Opt for high-quality seeds to ensure successful germination and abundant harvests. Additionally, mix in pest-deterring flowers like marigolds to enhance your garden's resilience and vibrancy.</p>
            <img src={vegieImage} alt="Picking the right spot" class="inline-image" />

            </li>
            <li>
            <h3>4. When to plant your vegetable?</h3>
            <p>Planting times vary across regions due to differing weather conditions, and each vegetable has specific temperature requirements. Consider these factors when planning your garden. Seek individual guidance for each crop to ensure optimal growth. Explore comprehensive resources for over 100 popular vegetables, herbs, and fruits, providing detailed instructions on planting, cultivation, and harvesting. These resources cover essential aspects such as watering, fertilization, and pest management, ensuring a successful gardening experience tailored to your needs.</p>
            <img src={vegetableImage} alt="Picking the right spot" class="inline-image" />

            </li>
        </ul>
        </div>
        <div className = 'heading-container'>
        <h2>Good Luck Growing! </h2>
        </div>

    </div>
  </div>

  );
}

export default Seminars;


