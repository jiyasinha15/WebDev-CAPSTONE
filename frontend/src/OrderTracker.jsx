
import React from "react";

const steps = ["Pending", "Processing", "Shipped", "Delivered"];

export default function OrderTracker({ status }) {
  const currentStatus = String(status || "Pending").toLowerCase();

  if (currentStatus === "cancelled") {
    return <p className="order-cancelled">❌ Order Cancelled</p>;
  }

  const currentIndex = steps.findIndex(
    (step) => step.toLowerCase() === currentStatus
  );

  const activeIndex = currentIndex === -1 ? 0 : currentIndex;

  return (
    <div className="order-tracker">
      {steps.map((step, index) => (
        <div
          key={step}
          className={`tracker-step ${index <= activeIndex ? "active" : ""}`}
        >
          <div className="tracker-circle">
            {index < activeIndex ? "✓" : index + 1}
          </div>
          <span>{step}</span>
        </div>
      ))}
    </div>
  );
}
