import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import ShoppingCart from './ShoppingCart';
import Tea from './Tea';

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
    </div>
  );
}

export default Shop;
