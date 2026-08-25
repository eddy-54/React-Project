import { useState, useEffect, useRef } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { TiTimes } from "react-icons/ti";
import { AiOutlineSearch } from "react-icons/ai";
import { NavLink } from "react-router-dom";

const GreenNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMenuClosing, setIsMenuClosing] = useState(false);
  const [searchState, setSearchState] = useState(false);
  const inputRef = useRef(null);
  const searchRef = useRef(null);
  const menuRef = useRef(null);
  const menuTimeoutRef = useRef(null);

  const toggleMenu = () => {
    if (isMenuOpen) {
      setIsMenuClosing(true);
      menuTimeoutRef.current = setTimeout(() => {
        setIsMenuOpen(false);
        setIsMenuClosing(false);
      }, 300);
      return;
    }

    clearTimeout(menuTimeoutRef.current);
    setIsMenuClosing(false);
    setIsMenuOpen(true);
  };
  const closeMenu = () => {
    clearTimeout(menuTimeoutRef.current);
    setIsMenuClosing(false);
    setIsMenuOpen(false);
  };
  function toggleSearch() {
    setSearchState(!searchState);
  }
  useEffect(() => {
    if (searchState && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchState]);
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        if (isMenuOpen) {
          setIsMenuClosing(true);
          clearTimeout(menuTimeoutRef.current);
          menuTimeoutRef.current = setTimeout(() => {
            setIsMenuOpen(false);
            setIsMenuClosing(false);
          }, 300);
        }
      }

      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchState(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isMenuOpen]);
  useEffect(() => {
    return () => clearTimeout(menuTimeoutRef.current);
  }, []);

  return (
    <div className="parent-div-1">
      <div className="space-1"></div>
      <div className="first-div">
        <ul
          ref={menuRef}
          className={`${isMenuOpen ? "MenuOpen" : "Normal-menu"} ${isMenuClosing ? "menu-closing" : ""} ${searchState ? "nav-search-open" : ""}`}
        >
          {/* icons and nav items hidden while search is open */}
          {!searchState &&
            (isMenuOpen ? (
              <TiTimes className="times" onClick={toggleMenu} />
            ) : (
              <GiHamburgerMenu className="hamburger" onClick={toggleMenu} />
            ))}

          <div
            ref={searchRef}
            className={`search-container ${searchState ? "open" : ""}`}
          >
            {!searchState && (
              <AiOutlineSearch className="search" onClick={toggleSearch} />
            )}
            <input
              ref={inputRef}
              type="text"
              placeholder="Search for an item"
              className="input"
            />
          </div>

          {!searchState && (
            <>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                <NavLink to="/catalog" onClick={closeMenu}>
                  Catalog
                </NavLink>
              </li>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                <NavLink to="/collection-points" onClick={closeMenu}>
                  Collection points
                </NavLink>
              </li>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                <NavLink to="/" onClick={closeMenu}>
                  Who we are
                </NavLink>
              </li>
            </>
          )}
        </ul>
        <h1 className="nav-h1">FREE</h1>
      </div>
    </div>
  );
};

export default GreenNav;
