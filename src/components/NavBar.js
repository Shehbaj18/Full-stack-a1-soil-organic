import React from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';
import user from '../images/user.png'; 
import cart from '../images/cart.png'; 

const NavBar = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark">
            <div className="container-fluid">
                <Link className="navbar-brand" to="/">SOIL Organics</Link> {/* Link to home */}
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarSupportedContent" style={{ flexDirection: 'row' }}> 
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/about">About</Link>
                        </li>
                        <li className="nav-item dropdown"> {/* Shop dropdown */}
                            <Link className="nav-link dropdown-toggle" to="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                Shop
                            </Link>
                            <ul className="dropdown-menu" aria-labelledby="navbarDropdown">
                                <li><Link className="dropdown-item" to="/shop">Shop All</Link></li>
                                <li><Link className="dropdown-item" to="/specials">Specials</Link></li>
                                <li><Link className="dropdown-item" to="/shop/tea">Tea</Link></li>
                                <li><Link className="dropdown-item" to="/shop/meat">Meat</Link></li>
                                <li><Link className="dropdown-item" to="/shop/dairy">Dairy</Link></li>
                                <li><Link className="dropdown-item" to="/shop/vegetables">Vegetables</Link></li>
                            </ul>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/specials">Specials</Link> 
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/mealplan">Meal Plan</Link> 
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/profile">Profile</Link>
                        </li>
                        <li className="nav-item"> 
                            <Link className="nav-link" to="/cart">Cart</Link>
                        </li>
                    </ul>
                    <form className="d-flex"> 
                        <Link className="btn btn-primary mx-1" to="/login" role="button">
                        <img src={user} alt="User" />
                        </Link>
                        <Link className="btn btn-primary mx-1" to="/ShoppingCartart" role="button">
                        <img src={cart} alt="cart" />
                        </Link>
                    </form>
                </div>
            </div>
        </nav>
    );
}
                
export default NavBar;
