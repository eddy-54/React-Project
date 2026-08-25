import { useLocation } from "react-router-dom";
import "./Orders.css";
const Orders = () => {
  const location = useLocation();
  const cartItems = location.state?.cartItems || [];
  return (
    <div className="orders-container">
      <div className="orders-header">
        <div>
          <p className="orders-eyebrow">Order history</p>
          <h1>Your orders</h1>
        </div>
        {cartItems.length > 0 && (
          <span className="orders-count">
            {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
          </span>
        )}
      </div>

      {cartItems.length > 0 ? (
        <div className="order-items">
          {cartItems.map((item, index) => (
            <div className="order-item" key={index}>
              <div className="orders-image-wrap">
                <img
                  src={item.imagePath}
                  alt={item.description}
                  className="orders-picture"
                />
              </div>
              <div className="order-details">
                <span className="order-label">
                  Order item {String(index + 1).padStart(2, "0")}
                </span>
                <h2>{item.description}</h2>
                <span className="order-points">{item.points} pts</span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-orders">
          <p className="empty-orders-icon">&#128230;</p>
          <h2>No orders yet</h2>
          <p>You haven't placed any orders yet.</p>
        </div>
      )}
    </div>
  );
};

export default Orders;
