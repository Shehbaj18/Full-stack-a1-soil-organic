import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';

// Import images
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
import blackTea from '../images/food/blacktea.png'; // Updated file extension
import decafCoffee from '../images/food/decafcoffee.png'; // Updated file extension
import greenTea from '../images/food/greentea.png'; // Updated file extension
import lamb from '../images/food/lamb.jpg';

// A function or object to map item names to their images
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
  const history = useHistory(); // Initialize useHistory

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Fetch cart items from local storage and set the state
    const storedCartItems = JSON.parse(localStorage.getItem('cartItems'));
    if (storedCartItems) {
      setCartItems(storedCartItems);
    }
  }, []);

  // Function to get the image for each item
  const getImageForItem = (itemName) => {
    // Return the image path from the mapping, or a default image if not found
    return itemImages[itemName] || 'path/to/default/image.jpg'; // Provide a default image path
  };

  const handleCheckout = () => {
    history.push('/checkout'); // Navigate to checkout page
  };

  // Function to calculate the total price of items in the cart
  const calculateTotalPrice = () => {
    let totalPrice = 0;
    cartItems.forEach(item => {
      totalPrice += item.price * item.quantity;
    });
    return totalPrice.toFixed(2); // Rounded to two decimal places
  };

  return (
    <div>
      <h2>Cart</h2>
      {cartItems && cartItems.length > 0 ? (
        <div>
          <ul style={{ padding: 0 }}>
            {cartItems.map((item, index) => (
              <li key={index} style={{ listStyleType: "none", marginBottom: "20px", display: "flex", alignItems: "center" }}>
                <img src={getImageForItem(item.name)} alt={item.name} style={{ width: "100px", marginRight: "20px" }} />
                <div>
                  <div><strong>{item.name}</strong> - ${item.price} each</div>
                  <div>Quantity: {item.quantity}</div>
                </div>
              </li>
            ))}
          </ul>
          <button onClick={handleCheckout}>Proceed to Checkout</button>
        </div>
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
}

export default Cart;

export { itemImages };