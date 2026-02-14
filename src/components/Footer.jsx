// footer page

import foodlogo from "../assets/images/foodlogo.jpg";

function Footer() {
    return (
        <footer className="bg-dark text-light pt-5 pb-3 mt-5">
            <div className="container">
                <div className="row text-start">

                    {/* Logo & About */}
                    <div className="col-md-4 mb-4">
                        <img
                            src={foodlogo}
                            alt="Foodie Logo"
                            style={{ width: "60px" }}
                            className="mb-3 rounded-circle"
                        />
                        <p>
                            Delicious food delivered fast to your doorstep.
                            Fresh meals from your favorite restaurants.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-md-4 mb-4">
                        <h5 className="mb-3 text-warning">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li><a href="/" className="text-light text-decoration-none">Home</a></li>
                            <li><a href="/restaurants" className="text-light text-decoration-none">Restaurants</a></li>
                            <li><a href="/cart" className="text-light text-decoration-none">Cart</a></li>
                            <li><a href="/contact" className="text-light text-decoration-none">Contact</a></li>
                        </ul>
                    </div>

                    {/* Contact Support */}
                    <div className="col-md-4 mb-4">
                        <h5 className="mb-3 text-warning">Contact Support</h5>
                        <p className="mb-1">
                            <i className="bi bi-envelope me-2 text-warning"></i>
                            support@foodie.com
                        </p>
                        <p className="mb-1">
                            <i className="bi bi-telephone me-2 text-warning"></i>
                            +91 98765 43210
                        </p>
                        <p>
                            <i className="bi bi-geo-alt me-2 text-warning"></i>
                            Hyderabad, India
                        </p>
                    </div>

                </div>

                {/* Copyright */}
                <hr className="border-secondary" />
                <div className="text-center">
                    © {new Date().getFullYear()} Foodie App. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}

export default Footer;
