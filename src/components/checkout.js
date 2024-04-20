import React, { useState, useEffect } from 'react';
import { useHistory } from 'react-router-dom';

function Checkout({ cartItems }) {
  const [totalPrice, setTotalPrice] = useState(0);
  const [creditCard, setCreditCard] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [cvv, setCVV] = useState('');
  const [paymentError, setPaymentError] = useState('');
  const [showSummary, setShowSummary] = useState(false);
  const history = useHistory();

  useEffect(() => {
    // Calculate total price if cartItems is not null or undefined and is not empty
    if (cartItems && cartItems.length > 0) {
      let totalPrice = 0;
      cartItems.forEach(item => {
        totalPrice += item.price * item.quantity;
      });
      setTotalPrice(totalPrice);
    }
  }, [cartItems]);

  const handlePayment = () => {
    if (!isValidCreditCard(creditCard)) {
      setPaymentError('Invalid credit card number.');
      return;
    }

    // Here you can implement the logic for processing the payment
    // For the sake of this example, we'll just simulate payment success
    if (creditCard && expirationDate && cvv) {
      // Simulate successful payment
      setTimeout(() => {
        setShowSummary(true);
      }, 1000);
    } else {
      setPaymentError('Please fill out all payment details.');
    }
  };

  const handleReturnToShop = () => {
    // Clear cart items
    localStorage.removeItem('cartItems');
    // Navigate to shop page
    history.push('/shop');
  };

  // Luhn algorithm for credit card validation
  const isValidCreditCard = (cardNumber) => {
    let sum = 0;
    let doubleUp = false;

    for (let i = cardNumber.length - 1; i >= 0; i--) {
      let curDigit = parseInt(cardNumber.charAt(i));

      if (doubleUp) {
        if ((curDigit *= 2) > 9) curDigit -= 9;
      }

      sum += curDigit;
      doubleUp = !doubleUp;
    }

    return sum % 10 === 0;
  };

  return (
    <div>
      {!showSummary ? (
        <div>
          <h2>Checkout</h2>
          <div>
            <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
          </div>
          <div>
            <label>Credit Card Number:</label>
            <input type="text" value={creditCard} onChange={(e) => setCreditCard(e.target.value)} />
          </div>
          <div>
            <label>Expiration Date:</label>
            <input type="text" value={expirationDate} onChange={(e) => setExpirationDate(e.target.value)} />
          </div>
          <div>
            <label>CVV:</label>
            <input type="text" value={cvv} onChange={(e) => setCVV(e.target.value)} />
          </div>
          {paymentError && <p style={{ color: 'red' }}>{paymentError}</p>}
          <button onClick={handlePayment}>Pay Now</button>
        </div>
      ) : (
        <div>
          <h2>Checkout Summary</h2>
          <p>Payment successful!</p>
          <p>Total Price: ${totalPrice.toFixed(2)}</p>
          <button onClick={handleReturnToShop}>Return to Shop</button>
        </div>
      )}
    </div>
  );
}

export default Checkout;
