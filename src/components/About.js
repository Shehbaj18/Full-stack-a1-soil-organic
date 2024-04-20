import React from 'react';
import './About.css';
import farmers from '../images/farmers.jpg';

const About = (props) => {
    // Function to determine the container class
    const getContainerClass = (index) => {
        return index % 2 === 0 ? "box-container" : "box-container box-container-reverse";
    };

    // New content for SOIL Organics
    const paragraphs = [
        {
            text: "At SOIL Organics, we're rooted in a commitment to nourishing communities with premium, organic produce. As a long-standing organic food grocer in Melbourne, we've cultivated a legacy of providing fresh, high-quality food while fostering education on sustainable living practices.",
            image: farmers
        },
        {
            text: "We believe in more than just selling groceries. We're dedicated to empowering individuals to make informed choices about their health and the planet. That's why we offer face-to-face seminars on topics ranging from diet and nutrition to small-scale organic farming. At SOIL, we're committed to cultivating a deeper understanding of the impact our food choices have on our bodies and the environment.",
            image: farmers
        },
        {
            text: "Beyond being a traditional food grocer, SOIL Organics is a hub for community engagement and education. Our seminars provide a platform for learning and discussion, fostering a sense of connection among our customers. Whether you're a seasoned organic enthusiast or just starting your journey toward a healthier lifestyle, we welcome you to join us in exploring the benefits of sustainable living.",
            image: farmers
        },
        {
            text: "From farm-fresh fruits and vegetables to locally sourced pantry staples, our shelves are stocked with a curated selection of premium organic goods. We partner with local farmers and producers who share our commitment to quality and sustainability, ensuring that every item we offer meets our rigorous standards. Together, we can cultivate a healthier, more sustainable future for all.",
            image: farmers
        }
    ];

    return (
        <div className="container">
            <h1 className="my-3">About SOIL</h1>
            <div className="row">
                <div className="col-md-6">
                    {paragraphs.map((paragraph, index) => (
                        <div key={index} className={getContainerClass(index)}>
                            <div className="box">
                                <p>{paragraph.text}</p>
                            </div>
                            <img src={paragraph.image} alt="SOIL Store" className="img-fluid" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
