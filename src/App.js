import React from 'react';
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import NavBar from './components/NavBar';
import About from './components/About';
import Login from './components/Login'; 
import Register from './components/Register'; 
import Home from './components/Home'; 
import Profile from './components/profile'; 
import Shop from './components/Shop';
import Specials from './components/specials'; // Import the Specials component
import MealPlan from './components/MealPlan'; // Import the MealPlan component

function App() {
  return (
    <>
      <Router>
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
            <Route exact path="/specials"> {/* Route for Specials page */}
              <Specials />
            </Route>
            <Route exact path="/mealplan"> {/* Route for MealPlan page */}
              <MealPlan />
            </Route>
          </Switch>
        </div>
      </Router>
    </>
  );
}

export default App;
