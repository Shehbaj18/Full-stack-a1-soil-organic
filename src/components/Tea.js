// Tea.js
import React, { useState, useEffect } from 'react';
import { Button, Alert } from 'react-bootstrap';
import { useHistory } from 'react-router-dom';
import './Tea.css'; // Import the CSS file for styling
import ShoppingCart from './ShoppingCart';

// Import images for tea and coffee items
import blackTea from '../images/food/blacktea.png';
import decafCoffee from '../images/food/decafcoffee.png';
import greenTea from '../images/food/greentea.png';

function Tea({ cartItems, setCartItems }) {
    const [quantity, setQuantity] = useState({});
    const [successMessage, setSuccessMessage] = useState('');
    const history = useHistory();
  

  const productPrices = {
    BlackTea: 3,
    DecafCoffee: 5,
    GreenTea: 3.5,
  };

  

  const addItemToCart = (productName, quantityToAdd) => {
    console.log('Adding item to cart:', productName, quantityToAdd);
    const existingItemIndex = cartItems.findIndex(item => item.name === productName);
    let updatedCartItems = [];
  
    if (existingItemIndex >= 0) {
      // Item already exists in the cart, update its quantity
      const updatedItem = {
        ...cartItems[existingItemIndex],
        quantity: cartItems[existingItemIndex].quantity + quantityToAdd
      };
      updatedCartItems = [
        ...cartItems.slice(0, existingItemIndex),
        updatedItem,
        ...cartItems.slice(existingItemIndex + 1)
      ];
    } else {
      // Item does not exist in the cart, add as new item
      const newItem = { name: productName, price: productPrices[productName], quantity: quantityToAdd };
      updatedCartItems = [...cartItems, newItem];
    }
  
    // Store updated cart items in local storage
    localStorage.setItem('cartItems', JSON.stringify(updatedCartItems));
  
    setCartItems(updatedCartItems);
    setQuantity({ ...quantity, [productName]: '' }); // Reset the input field for this product
    setSuccessMessage(`Added ${quantityToAdd} ${productName}(s) to cart`);
    setTimeout(() => {
      setSuccessMessage('');
    }, 3000);
  };
  

  const handleCheckCart = () => {
    history.push('/cart');
  };

  return (
    <div className="tea-container">
      <h1>Tea & Coffee</h1>
      <p>Explore our selection of organic teas and coffees sourced from the finest producers. From soothing green tea to bold black tea, find your perfect blend here.</p>
      {successMessage && <Alert variant="success">{successMessage}</Alert>}
      <div className="tea-items">
        {Object.keys(productPrices).map((productName, index) => (
          <div className="tea-item" key={index}>
            <img src={getImage(productName)} alt={productName} />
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
      <Button variant="secondary" onClick={handleCheckCart}>Check Cart</Button>
    </div>
  );
}

function getImage(productName) {
  switch (productName) {
    case 'BlackTea':
      return blackTea;
    case 'DecafCoffee':
      return decafCoffee;
    case 'GreenTea':
      return greenTea;
    default:
      return null;
  }
}

export default Tea;
