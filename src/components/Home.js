import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <footer className="home">
      <div className="home-content">
        <div className="home-section 1">
          <h2>SOIL Organics</h2>
          <p>We focus on bringing premium organic fresh food to the community!</p>
        </div>
        <div className="home-section links">
          <h2>Quick Links</h2>
          
        </div>
        <div className="home-section 2">
          <h2>Contact Us</h2>
          
        </div>
        <div className="home-section 3">
          <p>
          We acknowledge the Traditional Owners of Country on which we work, the Wurundjeri people of the Kulin Nation. We recognise their continuing connection to land, waters and culture, and ​pay our respects to their Elders.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Home;
