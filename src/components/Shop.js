import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import ShoppingCart from './ShoppingCart';
// import Checkout from './checkout'; // Import the Checkout component is now commented out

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
      <ShoppingCart cartItems={cartItems} setCartItems={setCartItems} />
      {/* <Checkout cartItems={cartItems} />  This line is now commented out to remove the Checkout from the Shop page */}
    </div>
  );
}

export default Shop;