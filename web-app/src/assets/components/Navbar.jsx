import "./Navbar.css";
import GreenNav from "./GreenNav";
import BrownNav from "./BrownNav";

const Navbar = ({userPoints}) => {
  return (
    < >
      <nav>
        <GreenNav />
        <BrownNav userPoints={userPoints}/>
      </nav>
    </>
  );
};

export default Navbar;
