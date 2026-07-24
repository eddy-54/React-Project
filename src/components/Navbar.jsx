import React from "react";
import "./Navbar.css";
import Pic from "./Pic.jpg";
import { BsFillHandbagFill } from "react-icons/bs";
import { AiOutlineSearch } from "react-icons/ai";
import { GiHamburgerMenu } from "react-icons/gi"

const Navbar = () => {
  return (
    <div>
      <nav>
        <div className="parent-div-1">
          <div className="space-1"></div>
          <div className="first-div">
            <ul>
              <GiHamburgerMenu className="hamburger" />
              <AiOutlineSearch className="search" />
              {/* <div className="ha">hamburg</div> */}
              <li>Catalog</li>
              <li>Collection points</li>
              <li>Who we are</li>
            </ul>
            <h1>FREE</h1>
          </div>
        </div>
        <div className="parent-div-2">
          <div className="second-div">
            <h1>CYCLE</h1>
            <ul>
              <li>Delivery </li>
              <li>Orders</li>
              <li>
                Balance <span>21 points</span>
              </li>
              <div>
              <img src={Pic} alt='Pic' className="pic" />
              <BsFillHandbagFill className="handbag" />
              </div>
            </ul>
          </div>
          <div className="space-2"></div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
