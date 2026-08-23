import "./Navbar.css";
import GreenNav from "./GreenNav";
import BrownNav from "./BrownNav";

const Navbar = ({userPoints, cart}) => {
  return (
    <div className="navbar">
      <nav>
        <GreenNav />
        <BrownNav userPoints={userPoints} cart={cart}/>
      </nav>
    </div>
  );
};

export default Navbar;
