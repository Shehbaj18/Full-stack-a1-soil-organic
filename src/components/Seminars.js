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
                    <div className="vegetable-tips">
                <h2>Tips for Growing Small Vegetables in Your Backyard</h2>
                <ul>
                <li>Choose vegetables that are suitable for small spaces, such as cherry tomatoes, lettuce, and herbs.</li>
                <li>Utilize vertical gardening techniques to maximize space, such as using trellises or hanging baskets.</li>
                <li>Consider container gardening for versatility and mobility.</li>
                <li>Opt for compact varieties of vegetables, which are specifically bred for small spaces.</li>
                <li>Ensure your backyard receives adequate sunlight for the vegetables you choose to grow.</li>
                <li>Regularly water and fertilize your plants to promote healthy growth.</li>
                <li>Practice crop rotation to maintain soil fertility and prevent disease.</li>
                <li>Keep an eye out for pests and diseases, and take appropriate measures to control them.</li>
                <li>Harvest your vegetables regularly to encourage continuous production.</li>
                </ul>
      </div>
        </div>
    );
};

export default Seminars;


