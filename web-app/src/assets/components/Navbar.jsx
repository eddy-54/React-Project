import { useState } from "react";
import "./Navbar.css";
import Pic from "../Pic.jpg";
import { BsFillHandbagFill } from "react-icons/bs";
import { AiOutlineSearch } from "react-icons/ai";
import { GiHamburgerMenu } from "react-icons/gi";
import { TiTimes } from "react-icons/ti";
import { IoIosArrowDown } from "react-icons/io";
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBrownMenuOpen, setIsBrownMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const toggleBrownMenu = () => {
    setIsBrownMenuOpen(!isBrownMenuOpen);
  };

  return (
    <div className="navbar-wrapper">
      {isMenuOpen && <div className="page-overlay" onClick={toggleMenu}></div>}
      <nav>
        <div className="parent-div-1">
          <div className="space-1"></div>
          <div className="first-div">
            <ul className={isMenuOpen ? "MenuOpen" : "Normal-menu"}>
              {isMenuOpen ? (
                <TiTimes className="times" onClick={toggleMenu} />
              ) : (
                <GiHamburgerMenu className="hamburger" onClick={toggleMenu} />
              )}
              <AiOutlineSearch className="search" />
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                Catalog
              </li>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                Collection points
              </li>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                Who we are
              </li>
            </ul>
            <h1>FREE</h1>
          </div>
        </div>
        <div className="parent-div-2">
          <div className="second-div">
            <h1>CYCLE</h1>
            <ul className="Brown-main-menu">
              {/* <ul className='brown-dropdown'>
                <IoIosArrowDown className='arrowdown' onClick={toggleBrownMenu}/>
                <li>Delivery</li>
                <li>Orders</li>
              </ul> */}
              <IoIosArrowDown className="arrowdown" onClick={toggleBrownMenu} />
              <ul className="mini-menu">
                <li
                  className={
                    isBrownMenuOpen
                      ? "brown-side-list-open"
                      : "brown-side-lists"
                  }
                >
                  Delivery
                </li>
                <li
                  className={
                    isBrownMenuOpen
                      ? "brown-side-list-open"
                      : "brown-side-lists"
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
      </nav>
    </div>
  );
};

export default Navbar;
