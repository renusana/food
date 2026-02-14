import { Link } from "react-router-dom";


function RestaurantCard({ restaurant }) {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100 shadow-sm">
                <img
                    src={restaurant.image}
                    className="card-img-top"
                    style={{ height: "250px", objectFit: "cover" }}
                    alt={restaurant.name}
                />
                <div className="card-body">
                    <h5>{restaurant.name}</h5>
                    <p>⭐ {restaurant.rating}</p>
                    <p>🚚 {restaurant.deliveryTime}</p>
                    <Link to={`/restaurant/${restaurant.id}`} className="btn btn-primary">View Menu</Link>
                </div>
            </div>
        </div>

    );
}


export default RestaurantCard;