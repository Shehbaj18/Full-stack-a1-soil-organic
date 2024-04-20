import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return ( 
    <section className="banner">
      <div className ="container-xx1">
        <div className="row">
          <div className = "banner-details">
            <h1 className="text1">MAKING MELBOURNE LOCAL</h1>
            <h2>Connecting Melbourne to local farmers to provide the best quality fresh produce.</h2>
            <Link className="button" to ="./Shop">Shop Now</Link>


          </div>
        </div>
      </div>
    </section>
   
  );
}

export default Home;
