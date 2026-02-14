// Order tracker page

import OrderTracker from "../components/OrderTracker";
import orderbanner from "../assets/images/orderbanner.png";

function TrackOrder() {

    // Dynamic Features Data
    const features = [
        {
            title: "Live Order Tracking",
            description: "Track your food in real-time from restaurant to doorstep.",
            icon: "bi-geo-alt-fill"
        },
        {
            title: "Estimated Delivery Time",
            description: "Get accurate delivery time updates.",
            icon: "bi-clock-fill"
        },
        {
            title: "Instant Notifications",
            description: "Receive updates when your order status changes.",
            icon: "bi-bell-fill"
        }
    ];

    return (
        <>
            {/* Banner Section */}
            <div
                className="container-fluid p-0 position-relative"
                style={{
                    backgroundImage: `url(${orderbanner})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    height: "350px"
                }}
            >
                <div className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-50"></div>

                <div className="position-relative text-white d-flex justify-content-center align-items-center h-100">
                    <h1 className="fw-bold">Track Your Order</h1>
                </div>
            </div>

            {/* Order Tracker Section */}
            <div className="container mt-5">
                <div className="text-center mb-4">
                    <h2>Order Status</h2>
                    <p className="text-muted">
                        Stay updated with your order progress
                    </p>
                </div>

                <OrderTracker />
            </div>

            {/* Features Section */}
            <div className="container mt-5 mb-5">
                <h3 className="text-center mb-4">Why Track With Us?</h3>

                <div className="row">
                    {features.map((feature, index) => (
                        <div key={index} className="col-md-4 mb-4">
                            <div className="card h-100 shadow-sm p-4 text-center border-0 bg-info-subtle">

                                {/* Icon */}
                                <div className="mb-3">
                                    <i
                                        className={`bi ${feature.icon}`}
                                        style={{ fontSize: "40px", color: "#ff6b6b" }}
                                    ></i>
                                </div>

                                <h5>{feature.title}</h5>
                                <p className="text-muted">
                                    {feature.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </>
    );
}

export default TrackOrder;
