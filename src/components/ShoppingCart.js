import React, { useState } from 'react';
import { Button, Alert } from 'react-bootstrap';
import './ShoppingCart.css';
import logo from '../images/organic tea.png';

function ShoppingCart({ cartItems, setCartItems }) {
  const [quantity, setQuantity] = useState({});
  const [successMessage, setSuccessMessage] = useState('');

  const productPrices = {
    'Organic Tea': 15,
    'Organic Coffee': 18,
    'Organic Meat': 15,
    'Organic Beef': 20,
    'Organic Milk': 16,
    'Organic Cheese': 12
  };

  const addItemToCart = (productName, quantity) => {
    console.log('Adding item to cart:', productName, quantity);
    const newItem = { name: productName, price: productPrices[productName], quantity: quantity };
    const updatedCartItems = [...cartItems, newItem];
  
    setCartItems(updatedCartItems); // Update cartItems state
    setQuantity({ ...quantity, [productName]: '' }); // Reset the quantity for the added item
    setSuccessMessage(`Added ${quantity} ${productName}(s) to cart`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };
  return (
    <div className="shopping-cart-container">
      <h2>Shop All</h2>
      {successMessage && <Alert variant="success">{successMessage}</Alert>}
      <div className="cart-items">
        {Object.keys(productPrices).map((productName, index) => (
          <div className="cart-item" key={index}>
            {productName === 'Organic Tea' && <img src={logo} alt={productName} />}
            <div className="item-details">
              <h4>{productName}</h4>
              <p>Price: ${productPrices[productName]}</p>
              <div className="item-options">
                <input
                  type="number"
                  min="1"
                  value={quantity[productName] || ''}
                  onChange={(e) => setQuantity({ ...quantity, [productName]: e.target.value })}
                />
                <Button variant="primary" onClick={() => addItemToCart(productName, quantity[productName] || 1)}>
                  Add
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ShoppingCart;
