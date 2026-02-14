// Home page

import { useState, useEffect } from "react";
import RestaurantCard from "../components/RestaurantCard";
import homebg from "../assets/images/homebg.jpg";
import briyaniimg from "../assets/images/briyaniimg.jpg";
import snack from "../assets/images/snack.webp";
import pizza from "../assets/images/pizza.avif";
import dessert from "../assets/images/dessert.avif";


function Home() {
    const [searchTerm, setSearchTerm] = useState("");
    const [restaurants, setRestaurants] = useState([]);

    useEffect(() => {
        fetch("/data.json")
            .then((res) => res.json())
            .then((data) => setRestaurants(data.restaurants))
            .catch((err) => console.error(err));
    }, []);

    const filteredRestaurants = restaurants.filter((res) =>
        res.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            {/* Hero Section */}
            <div
                className="container-fluid p-0"
            >
                <div
                    className="text-white text-center d-flex flex-column justify-content-center align-items-center position-relative"
                    style={{
                        backgroundImage: `url(${homebg})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        height: "400px"
                    }}
                >
                    {/* Overlay */}
                    <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

                    {/* Content */}
                    <div className="position-relative">
                        <h1 className="fw-bold text-warning">Delicious Food Delivered Fast</h1>

                        <div className="input-group mt-3">
                            <span className="input-group-text">
                                <i className="bi bi-search"></i>
                            </span>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search restaurants..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Restaurant Section */}
            <div className="container mt-5">
                <h3 className="mb-4">Popular Restaurants</h3>
                <div className="row">
                    {filteredRestaurants.length > 0 ? (
                        filteredRestaurants.map((res) => (
                            <RestaurantCard key={res.id} restaurant={res} />
                        ))
                    ) : (
                        <p>No restaurants found.</p>
                    )}
                </div>
            </div>

            {/* How It Works Section */}
            <div className="container my-5">
                <h2 className="text-center mb-4">How It Works</h2>
                <div className="row text-center bg-danger-subtle p-4 shadow-sm">
                    <div className="col-md-4">
                        <div className="p-4 shadow-sm rounded h-100 bg-light">
                            <i className="bi bi-search fs-1 text-danger"></i>
                            <h5 className="mt-3">Search Food</h5>
                            <p>Browse restaurants and explore your favorite meals.</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="p-4 shadow-sm rounded h-100 bg-light">
                            <i className="bi bi-cart fs-1 text-success"></i>
                            <h5 className="mt-3">Order Easily</h5>
                            <p>Add items to cart and place your order in seconds.</p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="p-4 shadow-sm rounded h-100 bg-light">
                            <i className="bi bi-truck fs-1 text-primary"></i>
                            <h5 className="mt-3">Fast Delivery</h5>
                            <p>Get your food delivered hot and fresh at your doorstep.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Choose Us Section */}
            <div className="container-fluid bg-light py-5">
                <div className="container">
                    <h2 className="text-center mb-4">Why Choose Us</h2>
                    <div className="row text-center bg-warning-subtle">
                        <div className="col-md-3">
                            <h4 className="fw-bold text-danger">500+</h4>
                            <p>Restaurants</p>
                        </div>

                        <div className="col-md-3">
                            <h4 className="fw-bold text-success">10K+</h4>
                            <p>Happy Customers</p>
                        </div>

                        <div className="col-md-3">
                            <h4 className="fw-bold text-primary">30 Min</h4>
                            <p>Average Delivery</p>
                        </div>

                        <div className="col-md-3">
                            <h4 className="fw-bold text-warning">24/7</h4>
                            <p>Customer Support</p>
                        </div>
                    </div>
                </div>
            </div>
            {/* Featured Categories Section */}
            <div className="container my-5">
                <h2 className="text-center mb-4">Explore by Categories</h2>

                <div className="row text-center">

                    <div className="col-6 col-md-3 mb-4">
                        <div className="card shadow-sm h-100">
                            <img
                                src={briyaniimg}
                                className="card-img-top"
                                style={{ height: "200px", objectFit: "cover" }}
                                alt="Biryani"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Biryani</h5>
                            </div>
                        </div>
                    </div>

                    <div className="col-6 col-md-3 mb-4">
                        <div className="card shadow-sm h-100">
                            <img
                                src={snack}
                                className="card-img-top"
                                style={{ height: "200px", objectFit: "cover" }}
                                alt="Snacks"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Snacks</h5>
                            </div>
                        </div>
                    </div>

                    <div className="col-6 col-md-3 mb-4">
                        <div className="card shadow-sm h-100">
                            <img
                                src={pizza}
                                className="card-img-top"
                                style={{ height: "200px", objectFit: "cover" }}
                                alt="Pizza"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Pizza</h5>
                            </div>
                        </div>
                    </div>

                    <div className="col-6 col-md-3 mb-4">
                        <div className="card shadow-sm h-100">
                            <img
                                src={dessert}
                                className="card-img-top"
                                style={{ height: "200px", objectFit: "cover" }}
                                alt="Desserts"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Desserts</h5>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

        </>
    );
}

export default Home;


