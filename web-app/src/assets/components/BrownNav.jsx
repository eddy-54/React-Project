import { useState } from "react";
import { BsFillHandbagFill } from "react-icons/bs";
import { IoIosArrowDown } from "react-icons/io";
import Pic from "../Pic.jpg";

const BrownNav = () => {
  const [isBrownMenuOpen, setIsBrownMenuOpen] = useState(false);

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
              Delivery
            </li>
            <li
              className={
                isBrownMenuOpen ? "brown-side-list-open" : "brown-side-lists"
              }
            >
              Orders
            </li>
          </ul>
          <li className="balance">
            Balance <span>21 points</span>
          </li>
          <div className="icons">
            <img src={Pic} className="pic" />
            <BsFillHandbagFill className="handbag" />
          </div>
        </ul>
      </div>
      <div className="space-2"></div>
    </div>
  );
};

export default BrownNav;
