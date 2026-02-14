// Cart page

// Cart page

import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import cartbanner from "../assets/images/cartbanner.jpg";

function Cart() {
    const { cartItems } = useContext(CartContext);
    const [checkoutMessage, setCheckoutMessage] = useState("");

    const handleCheckout = () => {
        setCheckoutMessage("✅ Your order has been placed successfully!");
    };

    return (
        <>
            {/* Banner Section */}
            <div
                className="container-fluid p-0 position-relative"
                style={{
                    backgroundImage: `url(${cartbanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "400px"
                }}
            >
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

                <div className="position-relative text-white d-flex justify-content-center align-items-center h-100">
                    <h1 className="fw-bold">Your Cart</h1>
                </div>
            </div>

            {/* Cart Content */}
            <div className="container mt-4">
                {cartItems.length === 0 ? (
                    <p>Your cart is empty.</p>
                ) : (
                    <>
                        {cartItems.map((item, index) => (
                            <div key={index} className="card mb-3 p-3">
                                <div className="row align-items-center">

                                    <div className="col-md-3">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="img-fluid rounded"
                                            style={{
                                                height: "120px",
                                                objectFit: "cover"
                                            }}
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <h6>{item.name}</h6>
                                        <p className="mb-0">₹ {item.price}</p>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {/* Checkout Button */}
                        <button
                            className="btn btn-primary"
                            onClick={handleCheckout}
                        >
                            Proceed to Checkout
                        </button>

                        {/* Message */}
                        {checkoutMessage && (
                            <div className="alert alert-success mt-3">
                                {checkoutMessage}
                            </div>
                        )}
                    </>
                )}
            </div>
        </>
    );
}

export default Cart;
