import "./Navbar.css";
import GreenNav from "./GreenNav";
import BrownNav from "./BrownNav";

const Navbar = () => {
  return (
    <div className="navbar-wrapper">
      <nav>
        <GreenNav />
        <BrownNav />
      </nav>
    </div>
  );
};

export default Navbar;
