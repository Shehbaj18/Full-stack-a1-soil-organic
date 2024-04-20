import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return ( 
    <section className="banner">
      <div className ="container-xx1">
        <div className="row">
          <div className = "banner-details">
            <h1 className="text1">Bringing Premium organic food to Melbourne</h1>
            <h2>Shop Local</h2>
            <Link className="button">Shop Now</Link>


          </div>
        </div>
      </div>
    </section>
   
  );
}

export default Home;
