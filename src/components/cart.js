import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';
import './cart.css';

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

const itemImages = {
  Apple: apples,
  Avocado: avacado,
  Blueberries: blueberries,
  Capsicum: capsicum,
  Eggplant: eggplant,
  Eggs6: eggs6,
  Eggs12: eggs12,
  'Full Cream Milk': fullCreamMilk,
  Lettuce: lettuce,
  'Low Fat Milk': lowFatMilk,
  'Oat Milk': oatMilk,
  Onions: onions,
  Potatoes: potatoes,
  Raspberries: raspberries,
  'Red Bell': redBell,
  Strawberries: strawberries,
  Tomatoes: tomatoes,
  Beef: beef,
  Chicken: chicken,
  BlackTea: blackTea,
  DecafCoffee: decafCoffee,
  GreenTea: greenTea,
  Lamb: lamb
};
function Cart() {
  const history = useHistory();

  const [cartItems, setCartItems] = useState([]);

  // Effect hook to load cart items from localStorage
  useEffect(() => {
  const storedCartItems = JSON.parse(localStorage.getItem('cartItems'));
    if (storedCartItems) {
      setCartItems(storedCartItems);
    }
  }, []);

  // Function to get image for a given item name
  const getImageForItem = (itemName) => {
    return itemImages[itemName] || 'path/to/default/image.jpg';
  };

    // Function to handle checkout
  const handleCheckout = () => {
    history.push('/checkout');
  };

    // Function to handle adding an item to the cart
  const handleAddItem = (itemName) => {
    const itemIndex = cartItems.findIndex(item => item.name === itemName);
    if (itemIndex !== -1) {
      const updatedCartItems = [...cartItems];
      updatedCartItems[itemIndex].quantity += 1;
      setCartItems(updatedCartItems);
    }
  };

    // Function to handle removing an item from the cart
  const handleRemoveItem = (itemName) => {
    const itemIndex = cartItems.findIndex(item => item.name === itemName);
    if (itemIndex !== -1) {
      const updatedCartItems = [...cartItems];
      if (updatedCartItems[itemIndex].quantity > 1) {
        updatedCartItems[itemIndex].quantity -= 1;
        setCartItems(updatedCartItems);
      } else {

        const filteredCartItems = updatedCartItems.filter(item => item.name !== itemName);
        setCartItems(filteredCartItems);
      }
    }
  };

    // Function to handle emptying the cart
  const handleEmptyCart = () => {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  };

    // Function to calculate total price of items in the cart
  const calculateTotalPrice = () => {
    let totalPrice = 0;
    cartItems.forEach(item => {
      totalPrice += item.price * item.quantity;
    });
    return totalPrice.toFixed(2);
  };

  return (
    <div className="final-cart-container">
      <h2>Cart</h2>
      {cartItems && cartItems.length > 0 ? (
        <div>
          <ul className="final-cart-items-list">
            {cartItems.map((item, index) => (
              <li key={index} className="final-cart-item">
                <img src={getImageForItem(item.name)} alt={item.name} />
                <div className="final-item-details">
                  <div><strong>{item.name}</strong> - ${item.price} each</div>
                  <div>Quantity: {item.quantity}</div>
                  <div className="final-item-actions">
                    <button onClick={() => handleAddItem(item.name)}>+</button>
                    <button onClick={() => handleRemoveItem(item.name)}>-</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p className="total-price">Total: ${calculateTotalPrice()}</p>
          <button className="checkout-button" onClick={handleCheckout}>Proceed to Checkout</button>
          <button className="empty-cart-button" onClick={handleEmptyCart}>Empty Cart</button>
        </div>
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
}

export default Cart;

export { itemImages };
