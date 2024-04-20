import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import ShoppingCart from './ShoppingCart';
import Checkout from './checkout'; // Import the Checkout component

function Shop() {
  const history = useHistory();
  const [cartItems, setCartItems] = useState([]);

  const isLoggedIn = localStorage.getItem('userData');
  if (!isLoggedIn) {
    history.push('/login');
    return null;
  }

  return (
    <div>
      <h1>Shop Page</h1>
      <ShoppingCart cartItems={cartItems} setCartItems={setCartItems} />
      {/* Pass the cartItems array to the Checkout component */}
      <Checkout cartItems={cartItems} /> 
    </div>
  );
}

export default Shop;
