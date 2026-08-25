import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./DeliveryPage.css";
const DeliveryPage = ({ userPoints, setCart }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    deliveryMethod: "eco-pickup",
  });

  // Dummy data for what is in their cart right now
  // const cartItems = [
  //   { id: 1, name: "Upcycled Plastic Jacket", points: 18 },
  //   { id: 3, name: "Organic Cotton Tote", points: 5 },
  // ];
const navigate = useNavigate()
  const location = useLocation();
  const cartItems = location.state?.cartData || [];

  const totalPoints = cartItems.reduce((total, item) => total + item.points, 0);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.fullName ||
      !formData.phone ||
      !formData.address ||
      !formData.city
    ) {
      alert("Please fill the form.");
     
      return;
    }
    alert(`Order placed successfully for ${formData.fullName}!`);
    setCart([])
     navigate("/orders", { state: { cartItems } })
  };

  return (
    <div className="delivery-container">
      {/* LEFT SIDE: The Shipping Form */}
      <form className="delivery-form" onSubmit={handleSubmit}>
        <h2 className="h2">Delivery Details</h2>

        <div className="input-group">
          <label>Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Phone Number</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="input-group">
          <label>Street Address</label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="input-group">
          <label>City / Region</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleInputChange}
            required
          />
        </div>

        {/* Eco-Friendly Delivery Options */}
        <h3>Delivery Method</h3>
        <div className="delivery-options">
          <label className="radio-label">
            <input
              type="radio"
              name="deliveryMethod"
              value="eco-pickup"
              checked={formData.deliveryMethod === "eco-pickup"}
              onChange={handleInputChange}
            />
            Eco-Pickup at Collection Center (Free)
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name="deliveryMethod"
              value="home-delivery"
              checked={formData.deliveryMethod === "home-delivery"}
              onChange={handleInputChange}
            />
            Home Delivery (Costs 2 Points)
          </label>
        </div>
      </form>

      {/* RIGHT SIDE: Order Summary */}
      <div className="order-summary">
        <h2>Order Summary</h2>
        <div className="summary-items">
          {cartItems.map((item, index) => (
            <div className="summary-row" key={index}>
              <span>{item.name}</span>
              <span>{item.points} pts</span>
            </div>
          ))}
        </div>

        <hr />

        <div className="summary-row total-row">
          <span>Total:</span>
          <span>{totalPoints} Points</span>
        </div>

        <div className="wallet-balance">
          <p>
            Your Wallet: <strong>{userPoints} Points</strong>
          </p>
          <p>
            Remaining After Order:{" "}
            <strong>{userPoints - totalPoints} Points</strong>
          </p>
        </div>
        <button type="submit" className="confirm-btn" onClick={handleSubmit}>
          Confirm Order
        </button>
      </div>
    </div>
  );
};

export default DeliveryPage;
