import React from 'react';
import './About.css';
import farmers from '../images/farmers.jpg';

function About() {
    return ( 
      <div>
        {/* Section 1: Text on the left, image on the right */}
        <div className="box1">
          <div className ="container1">
            <div className="row">
              <div className="col-md-6">
                <div className="text1">
                  <h1 className="text1.1">Section 1 Title</h1>
                  <h2>Section 1 Subtitle</h2>
                  <p>Sample text for Section 1. You can replace this with your own content later.</p>
                </div>
              </div>
              <div className="col-md-6">
                <img src={farmers} alt="Farmers" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Image on the left, text on the right */}
        <div className="box2">
          <div className ="container2">
            <div className="row">
              <div className="col-md-6">
                <img src={farmers} alt="Farmers" className="img-fluid" />
              </div>
              <div className="col-md-6">
                <div className="text2">
                  <h1 className="text2.1">Section 2 Title</h1>
                  <h2>Section 2 Subtitle</h2>
                  <p>Sample text for Section 2. You can replace this with your own content later.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Text on the left, image on the right */}
        <div className="box3">
          <div className ="container3">
            <div className="row">
              <div className="col-md-6">
                <div className="text3">
                  <h1 className="text3.1">Section 3 Title</h1>
                  <h2>Section 3 Subtitle</h2>
                  <p>Sample text for Section 3. You can replace this with your own content later.</p>
                </div>
              </div>
              <div className="col-md-6">
                <img src={farmers} alt="Farmers" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Image on the left, text on the right */}
        <div className="box4">
          <div className ="container4">
            <div className="row">
              <div className="col-md-6">
                <img src={farmers} alt="Farmers" className="img-fluid" />
              </div>
              <div className="col-md-6">
                <div className="text4">
                  <h1 className="text4.1">Section 4 Title</h1>
                  <h2>Section 4 Subtitle</h2>
                  <p>Sample text for Section 4. You can replace this with your own content later.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}

export default About;
