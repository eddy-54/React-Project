import {
  IoIosArrowForward,
  IoIosArrowBack,
} from "react-icons/io";
import { AiOutlineInstagram, AiFillGoogleCircle } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";

const BrownSide = ({ imageUrl }) => {
  return (
    <div className="brown-side">
      <p className="p1-text">
        You got a <span>10% bonus</span> as a loyal user
      </p>
      <div className="mini-div">
        <div className="arrows">
          <IoIosArrowBack className="arrow-1" />
          <IoIosArrowForward className="arrow-2" />
        </div>
        <div className="five">
          <span className="num">01</span>/05
        </div>
      </div>
      <img src={imageUrl} alt="" className="pica" />
      <p className="seclast-p">
        <span>Cotton made pants with top</span> <br /> 12 points
      </p>
      <div className="last-div">
        <p className="last-p">
          <span>1 extra point</span> for sharing
        </p>

        <BsFacebook className="facebook" />
        <AiFillGoogleCircle className="google" />
        <AiOutlineInstagram className="instagram" />
      </div>
    </div>
  );
};

export default BrownSide;
