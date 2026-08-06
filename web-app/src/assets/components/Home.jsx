import "./Home.css";
import GreenSide from "./GreenSide";
import BrownSide from "./BrownSide";
import girl from "../girl.jpg";

const Home = () => {
  return (
    <div>
      <div className="master-div">
        <GreenSide />
        <BrownSide imageUrl={girl} />
      </div>
    </div>
  );
};

export default Home;
