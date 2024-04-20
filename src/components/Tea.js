
import React from 'react';
import { Button } from 'react-bootstrap';
import './ShoppingCart.css';
import blackTea from '../images/food/blacktea.png';
import decafCoffee from '../images/food/decafcoffee.png';
import greenTea from '../images/food/greentea.png';

const Tea = ({ cartItems, setCartItems }) => {
  // Function to add tea or coffee to the cart
  const addToCart = (productName, price) => {
    const newCartItem = { name: productName, price: price, quantity: 1 };
    const existingItem = cartItems.find(item => item.name === productName);
    if (existingItem) {
      existingItem.quantity += 1;
      setCartItems([...cartItems]);
    } else {
      setCartItems([...cartItems, newCartItem]);
    }
    // Optionally, update local storage or state management
  };

  return (
    <div className="tea-coffee-container">
      <h2>Tea & Coffee Selection</h2>
      <div className="products">
        <div className="product">
          <img src={blackTea} alt="Black Tea" />
          <h3>Black Tea</h3>
          <Button onClick={() => addToCart('Black Tea', 3)}>Add to Cart</Button>
        </div>
        <div className="product">
          <img src={decafCoffee} alt="Decaf Coffee" />
          <h3>Decaf Coffee</h3>
          <Button onClick={() => addToCart('Decaf Coffee', 5)}>Add to Cart</Button>
        </div>
        <div className="product">
          <img src={greenTea} alt="Green Tea" />
          <h3>Green Tea</h3>
          <Button onClick={() => addToCart('Green Tea', 3.5)}>Add to Cart</Button>
        </div>
      </div>
    </div>
  );
};

export default Tea;
