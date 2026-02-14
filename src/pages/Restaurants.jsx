// restaurant page

import { useState, useEffect } from "react";
import RestaurantCard from "../components/RestaurantCard";
import hotelimg from "../assets/images/hotelimg.webp";

function Restaurants() {
    const [restaurants, setRestaurants] = useState([]);
    const [sortType, setSortType] = useState("");

    useEffect(() => {
        fetch("/data.json")
            .then((res) => res.json())
            .then((data) => setRestaurants(data.restaurants))
            .catch((err) => console.error("Error fetching data:", err));
    }, []);

    const sortedRestaurants = [...restaurants].sort((a, b) => {
        if (sortType === "rating") return b.rating - a.rating;
        if (sortType === "delivery")
            return parseInt(a.deliveryTime) - parseInt(b.deliveryTime);
        return 0;
    });

    return (
        <>
            {/* Banner Section */}
            <div
                className="container-fluid p-0 position-relative"
                style={{
                    backgroundImage: `url(${hotelimg})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "300px"
                }}
            >
                {/* Overlay */}
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

                {/* Text */}
                <div className="position-relative text-white d-flex justify-content-center align-items-center h-100">
                    <h1 className="fw-bold">Explore Our Restaurants</h1>
                </div>
            </div>

            {/* 🔥 Restaurant List Section */}
            <div className="container mt-4">
                <h2 className="mb-3">All Restaurants</h2>

                <div className="mb-3">
                    <select
                        className="form-select w-25"
                        onChange={(e) => setSortType(e.target.value)}
                    >
                        <option value="">Sort By</option>
                        <option value="rating">Rating (High to Low)</option>
                        <option value="delivery">Delivery Time</option>
                    </select>
                </div>

                <div className="row">
                    {sortedRestaurants.map((res) => (
                        <RestaurantCard key={res.id} restaurant={res} />
                    ))}
                </div>
            </div>
        </>
    );
}

export default Restaurants;
