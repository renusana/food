
import { NavLink, Link } from "react-router-dom";
import foodlogo from "../assets/images/foodlogo.jpg";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark custom-navbar">
            <div className="container">

                {/* Logo + Brand */}
                <Link className="navbar-brand d-flex align-items-center fst-italic" to="/">
                    <img
                        src={foodlogo}
                        alt="Foodie Logo"
                        width="40"
                        height="40"
                        className="me-2 rounded-circle"
                    />
                    Foodiehub
                </Link>

                {/* Hamburger Toggle Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarContent"
                    aria-controls="navbarContent"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navbar Links */}
                <div className="collapse navbar-collapse" id="navbarContent">
                    <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/">
                                Home
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/restaurants">
                                Restaurants
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/restaurant/:id">
                                RestaurantDetails
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/cart">
                                Cart
                            </NavLink>
                        </li>

                        <li className="nav-item">
                            <NavLink className="nav-link" to="/checkout">
                                Checkout
                            </NavLink>
                        </li>


                        <li className="nav-item">
                            <NavLink className="nav-link" to="/track-order/:id">
                                TrackOrder
                            </NavLink>
                        </li>

                    </ul>

                    {/* Right Side Buttons */}
                    <div className="d-flex">
                        <Link className="btn btn-outline-dark me-2" to="/login">
                            Login
                        </Link>

                        <Link className="btn btn-dark" to="/signup">
                            Sign Up
                        </Link>
                    </div>
                </div>

            </div>
        </nav>
    );
}

export default Navbar;
