import React from 'react';
import { useLocation } from 'react-router-dom';
// Import the itemImages mapping from your Cart component
import { itemImages } from './cart'; // Correctly importing itemImages with the correct caseimport apples from '../images/food/apples.jpg';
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

// Remove the second declaration of itemImages here

function Summary() {
  const location = useLocation();
  const { cartItems } = location.state;

  // Function to get the image for each item
  const getImageForItem = (itemName) => {
    // Return the image path from the mapping, or a default image if not found
    return itemImages[itemName] || 'path/to/default/image.jpg'; // Use the imported itemImages directly
  };

  return (
    <div>
      <h2>Summary</h2>
      <p>Your purchase was successful. Thank you!</p>
      <h3>Items Purchased:</h3>
      <ul>
        {cartItems.map((item, index) => (
          <li key={index}>
            <img src={getImageForItem(item.name)} alt={item.name} style={{ width: '50px', marginRight: '10px' }} />
            {item.name} - ${item.price} x {item.quantity}
          </li>
        ))}
      </ul>
      {/* Add any other summary information you want to display */}
    </div>
  );
}

export default Summary;