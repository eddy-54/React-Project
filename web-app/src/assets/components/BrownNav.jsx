import { useState } from "react";
import { BsFillHandbagFill } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";
import { NavLink, useNavigate } from "react-router-dom";
import Pic from "../Pic.jpg";

const BrownNav = ({ userPoints, cart }) => {
  const [isBrownMenuOpen, setIsBrownMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleBrownMenu = () => {
    setIsBrownMenuOpen(!isBrownMenuOpen);
  };

  return (
    <div className="parent-div-2">
      <div className="second-div">
        <h1>CYCLE</h1>
        <ul className="Brown-main-menu">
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
          <li className="balance">
            Balance: <span>{userPoints}</span>
          </li>
          <div className="icons">
            <img src={Pic} className="pic" />
            <BsFillHandbagFill
              className="handbag-icon"
              disabled={cart.length === 0}
              onClick={() =>
                navigate("/delivery", { state: { cartData: cart } })
              }
            />
            {/* c */}
            <div className={cart.length === 0 ? "cart-disabled" : "cart"}>{cart.length} </div>
          </div>
        </ul>
      </div>
      <div className="space-2"></div>
    </div>
  );
};

export default BrownNav;
