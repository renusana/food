// Product card

import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ item }) {
    const { addToCart } = useContext(CartContext);
    const [showMessage, setShowMessage] = useState(false);

    const handleAdd = () => {
        addToCart(item);
        setShowMessage(true);

        setTimeout(() => {
            setShowMessage(false);
        }, 2000);
    };

    return (
        <div className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm">
                <img
                    src={item.image}
                    className="card-img-top"
                    style={{ height: "200px", objectFit: "cover" }}
                    alt={item.name}
                />

                <div className="card-body text-center">
                    <h6>{item.name}</h6>
                    <p className="fw-bold">₹ {item.price}</p>

                    <button
                        className="btn btn-danger w-100"
                        onClick={handleAdd}
                    >
                        Add to Cart
                    </button>

                    {showMessage && (
                        <div className="alert alert-success mt-2 p-2">
                            ✔️ Product added!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ProductCard;
