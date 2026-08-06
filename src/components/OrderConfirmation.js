import React from "react";
import { Link, useLocation, Navigate } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation() {
  const location = useLocation();
  const { orderId, total } = location.state || {};

  if (!orderId) return <Navigate to="/" replace />;

  return (
    <div className="container confirm">
      <div className="confirm__mark">✓</div>
      <h1>Order placed</h1>
      <p className="confirm__sub">
        Order <strong>{orderId}</strong> is confirmed. A receipt for{" "}
        <strong>${total.toFixed(0)}</strong> would normally be emailed to you.
      </p>
      <div className="shelf confirm__rule" />
      <p className="confirm__note">
        This is a front-end demo, so no order was actually charged or shipped.
      </p>
      <Link to="/" className="btn">Continue shopping</Link>
    </div>
  );
}

export default OrderConfirmation;
