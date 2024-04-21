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
import Cart from './components/cart'; 
import Checkout from './components/checkout'; 
import Footer from './components/footer';
import Summary from './components/summary'; // Import the Summary component
import Tea from './components/Tea'; // Ensure the correct path to the Tea component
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
            <Route exact path="/seminars">
              <Seminars />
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
            <Route exact path="/shop/tea">
  <Tea />
</Route>
          </Switch>
        </div>
        <Footer />
      </Router>
    </>
  );
}

export default App;
