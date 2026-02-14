import { useEffect, useState } from "react";

function OrderTracker() {

    const stages = [
        { status: "Order Placed", progress: 25 },
        { status: "Preparing Food", progress: 50 },
        { status: "Out for Delivery", progress: 75 },
        { status: "Delivered", progress: 100 }
    ];

    const [currentStage, setCurrentStage] = useState(0);

    // Auto Progress Animation
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStage((prev) => {
                if (prev < stages.length - 1) {
                    return prev + 1;
                } else {
                    clearInterval(interval);
                    return prev;
                }
            });
        }, 3000); // change every 3 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mt-4">
            <div className="progress" style={{ height: "25px" }}>
                <div
                    className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                    role="progressbar"
                    style={{ width: `${stages[currentStage].progress}%` }}
                >
                    {stages[currentStage].status}
                </div>
            </div>
        </div>
    );
}

export default OrderTracker;
