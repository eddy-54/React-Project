import { useState } from 'react';
import "./Navbar.css";
import Pic from "../Pic.jpg";
import { BsFillHandbagFill } from "react-icons/bs";
import { AiOutlineSearch } from "react-icons/ai";
import { GiHamburgerMenu } from "react-icons/gi";
import {TiTimes} from 'react-icons/ti';
const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div >
      <nav>
        <div className="parent-div-1">
          <div className="space-1"></div>
          <div className="first-div">
            <ul className={isMenuOpen ? "MenuOpen" : "Normal-menu"}>
               {isMenuOpen ? <TiTimes className="times" onClick={toggleMenu} /> : <GiHamburgerMenu className="hamburger" onClick={toggleMenu} />}
              <AiOutlineSearch className="search" />
              <li className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}>Catalog</li>
              <li className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}>Collection points</li>
              <li className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}>Who we are</li>
            </ul>
            <h1>FREE</h1>
          </div>
        </div>
        <div className="parent-div-2">
          <div className="second-div">
            <h1>CYCLE</h1>
            <ul>
              <li className="brown-side-lists">Delivery</li>
              <li className="brown-side-lists">Orders</li>
              <li className="balance">
                Balance <span>21 points</span>
              </li>
              <div>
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
