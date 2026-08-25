import { useState, useRef, useEffect } from "react";
import { BsFillHandbagFill } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";

const BrownNav = ({ userPoints, cart }) => {
  const [isBrownMenuOpen, setIsBrownMenuOpen] = useState(false);
  const [showEmptyDropdown, setShowEmptyDropdown] = useState(false);
  const navigate = useNavigate();
  const cartRef = useRef(null);
  const menuRef = useRef(null);

  const toggleBrownMenu = () => {
    setIsBrownMenuOpen(!isBrownMenuOpen);
  };
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsBrownMenuOpen(false);
      }

      // If the click happened outside the cart wrapper, close the dropdown
      if (cartRef.current && !cartRef.current.contains(event.target)) {
        setShowEmptyDropdown(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    // Cleanup function so it doesn't cause memory leaks
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="parent-div-2">
      <div className="second-div">
        <h1 className="nav-h1">CYCLE</h1>
        <ul className="Brown-main-menu">
          <div
            ref={menuRef}
            className={`brown-menu-control ${isBrownMenuOpen ? "menu-open" : ""}`}
          >
            <IoIosArrowDown className="arrowdown" onClick={toggleBrownMenu} />
            <ul className="mini-menu">
              <li
                className={
                  isBrownMenuOpen ? "brown-side-list-open" : "brown-side-lists"
                }
              >
                <NavLink to="/delivery">Delivery</NavLink>
              </li>
              <li
                className={
                  isBrownMenuOpen ? "brown-side-list-open" : "brown-side-lists"
                }
              >
                <NavLink to="/orders">Orders</NavLink>
              </li>
            </ul>
          </div>
          <li className="balance">
            Balance: <span>{userPoints}</span>
          </li>
          <div className="icons" ref={cartRef}>
            <BsFillHandbagFill
              className="handbag-icon"
              // disabled={cart.length === 0}
              onClick={() => {
                if (cart.length === 0) {
                  // Toggle the dropdown open/closed
                  setShowEmptyDropdown(!showEmptyDropdown);
                } else {
                  // If they have items, ignore the dropdown and go straight to checkout
                  navigate("/delivery", { state: { cartData: cart } });
                }
              }}
            />
            {/* This only renders if the state is true AND the cart is empty */}
            {showEmptyDropdown && cart.length === 0 && (
              <div className="empty-cart-dropdown">
                <p>Your eco-cart is currently empty.</p>
              </div>
            )}
            <div
              className={
                cart.length === 0 ? "cart-disabled" : "number-of-items-in-cart"
              }
            >
              {cart.length}{" "}
            </div>
          </div>
        </ul>
      </div>
      <div className="space-2"></div>
    </div>
  );
};

export default BrownNav;
