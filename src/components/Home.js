import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return ( 
    <div>
      <div className="banner1">
        <div className ="container-xx1">
          <div className="row">
            <div className = "banner-details">
              <h1 className="text1">Linking Melbourne to Farm-Fresh Excellence</h1>
              <h2>We deliver premium, locally-grown produce directly to you!</h2>
              <Link className="button" to ="./Shop">Shop Now</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="banner2">
        <div className ="container-xx2">
          <div className="row">
            <div className = "banner-details">
              <h1 className="text1">Shop Fresh Produce</h1>
              <h2>Content for the second section goes here.</h2>
              <Link className="button" to ="./Shop">Explore More</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="banner3">
        <div className ="container-xx3">
          <div className="row">
            <div className = "banner-details">
              <h1 className="text1">Create Your Custom Meal Plan</h1>
              <h2>Content for the second section goes here.</h2>
              <Link className="button" to ="./Shop">Create now</Link>
            </div>
          </div>
        </div>
      </div>
      <div className="banner4">
        <div className ="container-xx4">
          <div className="row">
            <div className = "banner-details">
              <h1 className="text1">Our Seminars</h1>
              <h2>Learn how to live healthy!</h2>
              <Link className="button" to ="./Seminars">Discover Now</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
