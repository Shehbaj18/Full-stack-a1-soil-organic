import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';

function Checkout() {
  const history = useHistory();
  const [cartItems, setCartItems] = useState([]);
  const [creditCardNumber, setCreditCardNumber] = useState('');
  const [creditCardError, setCreditCardError] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [expiryError, setExpiryError] = useState('');
  const [purchaseSuccess, setPurchaseSuccess] = useState(false); // State for success message

  useEffect(() => {
    // Fetch cart items from local storage and set the state
    const storedCartItems = JSON.parse(localStorage.getItem('cartItems'));
    if (storedCartItems) {
      setCartItems(storedCartItems);
    }
  }, []);

  // Function to calculate the total price of items in the cart
  const calculateTotalPrice = () => {
    let totalPrice = 0;
    cartItems.forEach(item => {
      totalPrice += Number(item.price) * Number(item.quantity);
    });
    return totalPrice.toFixed(2); // Rounded to two decimal places
  };

  // Simple credit card validation function
  const validateCreditCard = (number) => {
    return /^\d{16}$/.test(number); // Checks if it's a 16-digit number
  };

  // Simple expiry date validation function
  const validateExpiryDate = (date) => {
    return /^\d{2}\/\d{2}$/.test(date); // Checks if it's in MM/YY format
  };

  const handlePayment = () => {
    if (!validateCreditCard(creditCardNumber)) {
      setCreditCardError('Invalid credit card number');
      return;
    }

    if (!validateExpiryDate(expiryDate)) {
      setExpiryError('Invalid expiry date');
      return;
    }

    // Proceed with payment
    // Example: Simulating a successful payment by clearing the cart and redirecting to the summary page
    localStorage.removeItem('cartItems'); // Clear cart
    setPurchaseSuccess(true); // Set success message to true
    setTimeout(() => {
      history.push({
        pathname: '/summary',
        state: { cartItems } // Pass cartItems as state to the Summary component
      });
    }, 3000); // Redirect to summary page after 3 seconds
  };

  return (
    <div>
      <h2>Checkout</h2>
      {purchaseSuccess && <p style={{ color: 'green' }}>Purchase successful! Redirecting to summary page...</p>} {/* Success message */}
      <div>
        <h3>Items in Cart:</h3>
        <ul>
          {Array.isArray(cartItems) && cartItems.map((item, index) => (
            <li key={index}>{item.name} - ${item.price} x {item.quantity}</li>
          ))}
        </ul>
      </div>
      <h3>Total Price: ${calculateTotalPrice()}</h3>
      <div>
        <label htmlFor="creditCard">Credit Card Number:</label>
        <input type="text" id="creditCard" value={creditCardNumber} onChange={(e) => setCreditCardNumber(e.target.value)} />
        {creditCardError && <p style={{ color: 'red' }}>{creditCardError}</p>}
      </div>
      <div>
        <label htmlFor="expiryDate">Expiry Date (MM/YY):</label>
        <input type="text" id="expiryDate" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} />
        {expiryError && <p style={{ color: 'red' }}>{expiryError}</p>}
      </div>
      <button onClick={handlePayment}>Pay Now</button>
    </div>
  );
}

export default Checkout;
