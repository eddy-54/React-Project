import { useState, useEffect, useRef } from "react";
import { GiHamburgerMenu } from "react-icons/gi";
import { TiTimes } from "react-icons/ti";
import { AiOutlineSearch } from "react-icons/ai";
import { NavLink } from "react-router-dom";

const GreenNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchState, setSearchState] = useState(false);
  const inputRef = useRef(null);
  const searchRef = useRef(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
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
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearchState(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="parent-div-1">
      <div className="space-1"></div>
      <div className="first-div">
        <ul
          className={`${isMenuOpen ? "MenuOpen" : "Normal-menu"} ${searchState ? "nav-search-open" : ""}`}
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
              placeholder="Search for something"
              className="input"
            />
          </div>

          {!searchState && (
            <>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                <NavLink to="/catalog" onClick={() => setIsMenuOpen(false)}>
                  Catalog
                </NavLink>
              </li>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                <NavLink
                  to="/collection-points"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Collection points
                </NavLink>
              </li>
              <li
                className={isMenuOpen ? "MenuOpen-lists" : "MenuClosed-lists"}
              >
                <NavLink to="/" onClick={() => setIsMenuOpen(false)}>
                  Who we are
                </NavLink>
              </li>
            </>
          )}
        </ul>
        <h1>FREE</h1>
      </div>
    </div>
  );
};

export default GreenNav;
