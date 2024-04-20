import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';
import Banner from './components/Banner';
import NavBar from './components/NavBar';
import About from './components/About';
import Login from './components/Login';
import Register from './components/Register';
import Home from './components/Home';
import Profile from './components/Profile';
import Shop from './components/Shop';
import Seminars from './components/Seminars';
import Specials from './components/specials';
import MealPlan from './components/MealPlan';
<<<<<<< HEAD
import Cart from './components/Cart'; 
import Checkout from './components/checkout'; // Import the Checkout component
import Footer from './components/footer'; // Corrected the import path for Footer
import Summary from './components/summary';
=======
import Cart from './components/cart'; 
import Checkout from './components/checkout'; 
import Footer from './components/footer';

>>>>>>> ab97045bf0c97c89b38ddb63861839c1ca43eeb3
function App() { 
  return (
    <>
      <Router>
        <Banner />
        <NavBar />
        <div className="container">
          <Switch>
            <Route exact path="/">
              <Home />
            </Route>
            <Route exact path="/about">
              <About />
            </Route>
            <Route exact path="/login">
              <Login />
            </Route>
            <Route exact path="/register">
              <Register />
            </Route>
            <Route exact path="/profile">
              <Profile />
            </Route>
            <Route exact path="/shop">
              <Shop />
            </Route>
            <Route exact path="/cart"> 
              <Cart />
            </Route>
            <Route exact path="/specials">
              <Specials />
            </Route>
            <Route exact path="/mealplan">
              <MealPlan />
            </Route>
            <Route exact path="/checkout">
              <Checkout />
            </Route>
            <Route exact path="/summary">
  <Summary />
</Route>
          </Switch>
        </div>
        <Footer />
      </Router>
    </>
  );
}

export default App;
