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
  const history = useHistory();

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const storedCartItems = JSON.parse(localStorage.getItem('cartItems'));
    if (storedCartItems) {
      setCartItems(storedCartItems);
    }
  }, []);

  const getImageForItem = (itemName) => {
    return itemImages[itemName] || 'path/to/default/image.jpg';
  };

  const handleCheckout = () => {
    history.push('/checkout');
  };

  const handleAddItem = (itemName) => {
    const itemIndex = cartItems.findIndex(item => item.name === itemName);
    if (itemIndex !== -1) {
      const updatedCartItems = [...cartItems];
      updatedCartItems[itemIndex].quantity += 1;
      setCartItems(updatedCartItems);
    }
  };

  const handleRemoveItem = (itemName) => {
    const itemIndex = cartItems.findIndex(item => item.name === itemName);
    if (itemIndex !== -1) {
      const updatedCartItems = [...cartItems];
      if (updatedCartItems[itemIndex].quantity > 1) {
        updatedCartItems[itemIndex].quantity -= 1;
        setCartItems(updatedCartItems);
      } else {
        // If quantity is 1, remove the item from the cart
        const filteredCartItems = updatedCartItems.filter(item => item.name !== itemName);
        setCartItems(filteredCartItems);
      }
    }
  };

  const handleEmptyCart = () => {
    setCartItems([]);
    localStorage.removeItem('cartItems');
  };

  const calculateTotalPrice = () => {
    let totalPrice = 0;
    cartItems.forEach(item => {
      totalPrice += item.price * item.quantity;
    });
    return totalPrice.toFixed(2);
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
                  <div>
                    <button style={{ marginRight: "10px" }} onClick={() => handleAddItem(item.name)}>+</button>
                    <button style={{ marginRight: "10px" }} onClick={() => handleRemoveItem(item.name)}>-</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <p>Total: ${calculateTotalPrice()}</p>
          <button style={{ marginRight: "10px" }} onClick={handleCheckout}>Proceed to Checkout</button>
          <button onClick={handleEmptyCart}>Empty Cart</button>
        </div>
      ) : (
        <p>Your cart is empty.</p>
      )}
    </div>
  );
}

export default Cart;

export { itemImages };
