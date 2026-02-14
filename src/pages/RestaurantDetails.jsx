// restaurant details

import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";

function RestaurantDetails() {
    const { id } = useParams();
    const [foods, setFoods] = useState([]);
    const [restaurant, setRestaurant] = useState(null);

    useEffect(() => {
        fetch("/data.json")
            .then((res) => res.json())
            .then((data) => {
                setFoods(data.foods);

                const selectedRestaurant = data.restaurants.find(
                    (r) => r.id === parseInt(id)
                );

                setRestaurant(selectedRestaurant);
            })
            .catch((err) => console.error(err));
    }, [id]);

    const menu = foods.filter(
        (f) => f.restaurantId === parseInt(id)
    );

    return (
        <>
            {/* Banner Section */}
            {restaurant && (
                <div
                    className="container-fluid p-0 position-relative"
                    style={{
                        backgroundImage: `url(${restaurant.image})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        height: "300px"
                    }}
                >
                    {/* Overlay */}
                    <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

                    {/* Text */}
                    <div className="position-relative text-white d-flex justify-content-center align-items-center h-100">
                        <h1 className="fw-bold">{restaurant.name}</h1>
                    </div>
                </div>
            )}

            {/* Menu Section */}
            <div className="container mt-4">
                <h2 className="mb-4">Menu</h2>

                <div className="row">
                    {menu.length > 0 ? (
                        menu.map((item) => (
                            <ProductCard key={item.id} item={item} />
                        ))
                    ) : (
                        <p>No items found.</p>
                    )}
                </div>
            </div>
        </>
    );
}

export default RestaurantDetails;
