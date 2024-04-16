import React from 'react';

const Seminars = (props) => {
    const myStyle = {
        color: props.mode === 'dark' ? 'white' : '#042743',
        backgroundColor: props.mode === 'dark' ? 'rgb(36 74 104)' : 'white',
    };

    return (
        <div className="container">
            <h1 className="my-3" style={{ color: props.mode === 'dark' ? 'white' : '#042743' }}>
                About SOIL
            </h1>
            <div className="row">
                <div className="col-md-6">
                    <p style={myStyle}>
                        The COVID-19 pandemic has brought significant challenges to many businesses, especially small-medium scale retailers like SOIL. SOIL, an organic food grocer in Melbourne, has been dedicated to providing premium organic fresh food to the community. Beyond just selling groceries, SOIL conducts face-to-face seminars on diet, nutrition, and small-scale organic farming, aiming to educate and engage with its customers.
                    </p>
                    <p style={myStyle}>
                        However, SOIL has been struggling to keep up with the changing landscape, particularly in the online space. With an outdated website and limited online capabilities, SOIL has faced tough competition from online food businesses. These competitors offer features like online shopping, forums for discussion, reviews, and home delivery, leaving SOIL behind.
                    </p>
                    <p style={myStyle}>
                        To address these challenges, SOIL has secured funding to revamp its website experience. The new website aims to enhance user engagement, provide online shopping capabilities, and offer a seamless experience for customers.
                    </p>
                </div>
                {/* <div className="col-md-6">
                    <img src="soil-image.jpg" alt="SOIL Store" className="img-fluid" />
                </div> */}
            </div>
        </div>
    );
};

export default Seminars;
