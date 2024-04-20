import React from 'react';
import './About.css'; // Import CSS file
import profileImage from "../images/profile.jpg"; // Import the image

const About = (props) => {
    return (
        <div className="container">
            <h1 className="my-3">About SOIL</h1>
            <div className="row">
                <div className="col-md-6">
                    <div className="box-container">
                        <div className="box">
                            <p>
                                The COVID-19 pandemic has brought significant challenges to many businesses, especially small-medium scale retailers like SOIL. SOIL, an organic food grocer in Melbourne, has been dedicated to providing premium organic fresh food to the community. Beyond just selling groceries, SOIL conducts face-to-face seminars on diet, nutrition, and small-scale organic farming, aiming to educate and engage with its customers.
                            </p>
                        </div>
                        <img src="soil-image1.jpg" alt="SOIL Store" className="img-fluid right-img" />
                    </div>
                    <div className="box-container">
                        <img src="soil-image2.jpg" alt="SOIL Store" className="img-fluid left-img" />
                        <div className="box">
                            <p>
                                However, SOIL has been struggling to keep up with the changing landscape, particularly in the online space. With an outdated website and limited online capabilities, SOIL has faced tough competition from online food businesses. These competitors offer features like online shopping, forums for discussion, reviews, and home delivery, leaving SOIL behind.
                            </p>
                        </div>
                    </div>
                    <div className="box-container">
                        <div className="box">
                            <p>
                                To address these challenges, SOIL has secured funding to revamp its website experience. The new website aims to enhance user engagement, provide online shopping capabilities, and offer a seamless experience for customers.
                            </p>
                        </div>
                        <img src="soil-image3.jpg" alt="SOIL Store" className="img-fluid right-img" />
                    </div>
                    <div className="box-container">
                        <img src="soil-image4.jpg" alt="SOIL Store" className="img-fluid left-img" />
                        <div className="box">
                            <p>
                                To address these challenges, SOIL has secured funding to revamp its website experience. The new website aims to enhance user engagement, provide online shopping capabilities, and offer a seamless experience for customers.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
