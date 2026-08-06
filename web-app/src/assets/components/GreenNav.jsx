import { useState } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { TiTimes } from "react-icons/ti";
import { AiOutlineSearch } from "react-icons/ai";

const GreenNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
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
          <li className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}>
            Catalog
          </li>
          <li className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}>
            Collection points
          </li>
          <li className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}>
            Who we are
          </li>
        </ul>
        <h1>FREE</h1>
      </div>
    </div>
  );
};

export default GreenNav;
