// checkout page

import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import successimg from "../assets/images/successimg.webp";
import checkoutbanner from "../assets/images/checkoutbanner.jpg";

function Checkout() {
    const { cartItems, setCartItems } = useContext(CartContext);

    const [showModal, setShowModal] = useState(false);
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [errors, setErrors] = useState({});

    const totalAmount = cartItems.reduce(
        (total, item) => total + item.price,
        0
    );

    const validateForm = () => {
        let newErrors = {};

        if (!address.trim()) {
            newErrors.address = "Address is required";
        } else if (address.length < 10) {
            newErrors.address = "Address must be at least 10 characters";
        }

        if (!paymentMethod) {
            newErrors.paymentMethod = "Please select a payment method";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handlePlaceOrder = () => {
        if (validateForm()) {
            setShowModal(true);
            setCartItems([]);
            setAddress("");
            setPaymentMethod("");
        }
    };

    const closeModal = () => {
        setShowModal(false);
    };

    return (
        <>
            {/* Banner Section */}
            <div
                className="container-fluid p-0 position-relative"
                style={{
                    backgroundImage: `url(${checkoutbanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "400px"
                }}
            >
                {/* Overlay */}
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

                {/* Text */}
                <div className="position-relative text-white d-flex justify-content-center align-items-center h-100">
                    <h1 className="fw-bold">Checkout</h1>
                </div>
            </div>

            {/* Checkout Content */}
            <div className="container mt-4 mb-5">
                {cartItems.length === 0 ? (
                    <p>No items in checkout.</p>
                ) : (
                    <>
                        {cartItems.map((item, index) => (
                            <div key={index} className="card mb-2 p-2">
                                <div className="d-flex justify-content-between">
                                    <span>{item.name}</span>
                                    <span>₹ {item.price}</span>
                                </div>
                            </div>
                        ))}

                        <h5 className="mt-3">Total: ₹ {totalAmount}</h5>

                        {/* Address */}
                        <input
                            className="form-control mb-1 mt-3"
                            placeholder="Enter Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                        />
                        {errors.address && (
                            <small className="text-danger">
                                {errors.address}
                            </small>
                        )}

                        {/* Payment */}
                        <select
                            className="form-select mb-1 mt-3"
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        >
                            <option value="">Select Payment Method</option>
                            <option>Cash on Delivery</option>
                            <option>UPI</option>
                            <option>Card</option>
                        </select>
                        {errors.paymentMethod && (
                            <small className="text-danger">
                                {errors.paymentMethod}
                            </small>
                        )}

                        <button
                            className="btn btn-success mt-3"
                            onClick={handlePlaceOrder}
                        >
                            Place Order
                        </button>
                    </>
                )}
            </div>

            {/* 🔹 Success Modal */}
            {showModal && (
                <>
                    <div
                        className="position-fixed top-0 start-0 w-100 h-100 bg-dark"
                        style={{ opacity: 0.6, zIndex: 1040 }}
                    ></div>

                    <div
                        className="position-fixed top-50 start-50 translate-middle bg-white p-4 rounded shadow text-center"
                        style={{ zIndex: 1050, width: "350px" }}
                    >
                        <img
                            src={successimg}
                            alt="Success"
                            className="img-fluid mb-3"
                            style={{ height: "120px" }}
                        />

                        <h5 className="text-success">
                            🎉 Order Placed Successfully!
                        </h5>

                        <button
                            className="btn btn-primary mt-3"
                            onClick={closeModal}
                        >
                            Close
                        </button>
                    </div>
                </>
            )}
        </>
    );
}

export default Checkout;
