import { useLocation } from "react-router-dom"
import "./Orders.css"
const Orders = () => {
    const location = useLocation();
  const cartItems = location.state?.cartItems || [];
  return (
    <div className="orders-container">

      <h1>My Orders</h1>
        {cartItems.length > 0 ? (
          <div className="order-items">
            {cartItems.map((item, index) => (
              <div className="order-item" key={index}>
                <span>{item.description}</span>
                <span>{item.points} pts</span>
              </div>
            ))}
          </div>
        ) : (
          <p>You haven't placed any orders yet.</p>
        )}
    </div>
  );
};

export default Orders;