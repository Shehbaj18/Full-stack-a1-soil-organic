import React from 'react';
import './About.css';
import farmers from '../images/farmers.jpg';

const About = (props) => {
    // Function to determine the container class
    const getContainerClass = (index) => {
        return index % 2 === 0 ? "box-container" : "box-container box-container-reverse";
    };

    // Array of paragraphs (for demonstration, you might have this data coming from props or state)
    const paragraphs = [
        "The COVID-19 pandemic has brought significant challenges to many businesses, especially small-medium scale retailers like SOIL. SOIL, an organic food grocer in Melbourne, has been dedicated to providing premium organic fresh food to the community. Beyond just selling groceries, SOIL conducts face-to-face seminars on diet, nutrition, and small-scale organic farming, aiming to educate and engage with its customers.",
        "However, SOIL has been struggling to keep up with the changing landscape, particularly in the online space. With an outdated website and limited online capabilities, SOIL has faced tough competition from online food businesses. These competitors offer features like online shopping, forums for discussion, reviews, and home delivery, leaving SOIL behind.",
        "To address these challenges, SOIL has secured funding to revamp its website experience. The new website aims to enhance user engagement, provide online shopping capabilities, and offer a seamless experience for customers."
    ];

    return (
        <div className="container">
            <h1 className="my-3">About SOIL</h1>
            <div className="row">
                <div className="col-md-6">
                    {paragraphs.map((paragraph, index) => (
                        <div key={index} className={getContainerClass(index)}>
                            <div className="box">
                                <p>{paragraph}</p>
                            </div>
                            <img src={farmers} alt="SOIL Store" className={index % 2 === 0 ? "img-fluid right-img" : "img-fluid left-img"} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;