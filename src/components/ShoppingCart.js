// ShoppingCart.js
import React, { useState, useEffect } from 'react';
import { Button, Alert } from 'react-bootstrap';
import { useHistory } from 'react-router-dom';
import './ShoppingCart.css';
import apples from '../images/food/apples.jpg';
import avacado from '../images/food/avocado.jpg';
import blueberries from '../images/food/blueberries.jpg';
import capsicum from '../images/food/capsicum.jpg';
import eggplant from '../images/food/eggplant.jpg';
import eggs6 from '../images/food/eggs6.jpg';
import eggs12 from '../images/food/eggs12.jpg';
import fullCreamMilk from '../images/food/FCmilk.png';
import lettuce from '../images/food/lettuce.jpg';
import lowFatMilk from '../images/food/LFmilk.png';
import oatMilk from '../images/food/Oatmilk.png';
import onions from '../images/food/onions.jpg';
import potatoes from '../images/food/potatoes.jpg';
import raspberries from '../images/food/raspberries.jpg';
import redBell from '../images/food/redbell.jpg';
import strawberries from '../images/food/strawberries.jpg';
import tomatoes from '../images/food/tomatoes.jpg';
import beef from '../images/food/beef.jpg';
import chicken from '../images/food/chicken.jpg';
import blackTea from '../images/food/blacktea.png';
import decafCoffee from '../images/food/decafcoffee.png';
import greenTea from '../images/food/greentea.png';
import lamb from '../images/food/lamb.jpg';

function ShoppingCart({ cartItems, setCartItems }) {
  const [quantity, setQuantity] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const history = useHistory();

  const productPrices = {
    Apple: 2,
    Avocado: 3,
    Blueberries: 5,
    Capsicum: 2.5,
    Eggplant: 2,
    Eggs6: 4,
    Eggs12: 7,
    'Full Cream Milk': 3.5,
    Lettuce: 2,
    'Low Fat Milk': 3,
    'Oat Milk': 4,
    Onions: 1.5,
    Potatoes: 2,
    Raspberries: 4.5,
    'Red Bell': 2.5,
    Strawberries: 5,
    Tomatoes: 1.8,
    Beef: 6,
    Chicken: 4,
    BlackTea: 3,
    DecafCoffee: 5,
    GreenTea: 3.5,
    Lamb: 8
  };

  useEffect(() => {
    // Load cart items from local storage on component mount
    const storedCartItems = JSON.parse(localStorage.getItem('cartItems'));
    if (storedCartItems) {
      setCartItems(storedCartItems);
    }
  }, []);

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
   
    <div className="shopping-cart-container">
      <h1>Shop All</h1>
      <p>Our selection of organic groceries proudly champions local farmers and producers throughout Melbourne and Victoria. Whether you opt for a single purchase or regular delivery, enjoy complimentary shipping when you order alongside one of our organic groceries.</p>
      {successMessage && <Alert variant="success">{successMessage}</Alert>}
      <div className="cart-items">
        {Object.keys(productPrices).map((productName, index) => (
          <div className="cart-item" key={index}>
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
    case 'Apple':
      return apples;
    case 'Avocado':
      return avacado;
    case 'Blueberries':
      return blueberries;
    case 'Capsicum':
      return capsicum;
    case 'Eggplant':
      return eggplant;
    case 'Eggs6':
      return eggs6;
    case 'Eggs12':
      return eggs12;
    case 'Full Cream Milk':
      return fullCreamMilk;
    case 'Lettuce':
      return lettuce;
    case 'Low Fat Milk':
      return lowFatMilk;
    case 'Oat Milk':
      return oatMilk;
    case 'Onions':
      return onions;
    case 'Potatoes':
      return potatoes;
    case 'Raspberries':
      return raspberries;
    case 'Red Bell':
      return redBell;
    case 'Strawberries':
      return strawberries;
    case 'Tomatoes':
      return tomatoes;
    case 'Beef':
      return beef;
    case 'Chicken':
      return chicken;
    case 'BlackTea':
      return blackTea;
    case 'DecafCoffee':
      return decafCoffee;
    case 'GreenTea':
      return greenTea;
    case 'Lamb':
      return lamb;
    default:
      return null;
  }
}

export default ShoppingCart;
