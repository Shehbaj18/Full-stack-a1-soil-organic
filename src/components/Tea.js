// Tea.js
import React, { useState } from 'react';
import { Button, Alert } from 'react-bootstrap';
import './tea.css';
import blackTea from '../images/food/blacktea.png';
import decafCoffee from '../images/food/decafcoffee.png';
import greenTea from '../images/food/greentea.png';
import { useHistory } from 'react-router-dom';

const Tea = ({ cartItems, setCartItems }) => {
  const [quantity, setQuantity] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const history = useHistory();

  const productPrices = {
    'Black Tea': 3,
    'Decaf Coffee': 5,
    'Green Tea': 3.5
  };

  const addToCart = (productName) => {
    const newCartItem = { name: productName, price: productPrices[productName], quantity: quantity[productName] || 1 };
    setCartItems([...cartItems, newCartItem]);
    localStorage.setItem('cartItems', JSON.stringify([...cartItems, newCartItem])); // Store items in local storage
    setSuccessMessage(`Added ${newCartItem.quantity} ${productName}(s) to cart`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };

  const handleCheckCart = () => {
    history.push('/cart');
  };

  return (
    <div className="tea-coffee-container">
      <h2>Tea & Coffee Selection</h2>
      {successMessage && <Alert variant="success">{successMessage}</Alert>}
      <div className="products">
        <div className="product">
          <img src={blackTea} alt="Black Tea" />
          <h3>Black Tea</h3>
          <div className="item-options">
            <input
              type="number"
              min="1"
              value={quantity['Black Tea'] || ''}
              onChange={(e) => setQuantity({ ...quantity, 'Black Tea': e.target.value })}
            />
            <Button onClick={() => addToCart('Black Tea')}>Add to Cart</Button>
          </div>
        </div>
        <div className="product">
          <img src={decafCoffee} alt="Decaf Coffee" />
          <h3>Decaf Coffee</h3>
          <div className="item-options">
            <input
              type="number"
              min="1"
              value={quantity['Decaf Coffee'] || ''}
              onChange={(e) => setQuantity({ ...quantity, 'Decaf Coffee': e.target.value })}
            />
            <Button onClick={() => addToCart('Decaf Coffee')}>Add to Cart</Button>
          </div>
        </div>
        <div className="product">
          <img src={greenTea} alt="Green Tea" />
          <h3>Green Tea</h3>
          <div className="item-options">
            <input
              type="number"
              min="1"
              value={quantity['Green Tea'] || ''}
              onChange={(e) => setQuantity({ ...quantity, 'Green Tea': e.target.value })}
            />
            <Button onClick={() => addToCart('Green Tea')}>Add to Cart</Button>
          </div>
        </div>
      </div>
      <Button variant="secondary" onClick={handleCheckCart}>Check Cart</Button> {/* Button to check cart */}
    </div>
  );
};

export default Tea;

// ShoppingCart.js
// No changes needed here.
