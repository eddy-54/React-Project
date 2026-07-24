import React from "react";
import "./Home.css";
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowBack } from "react-icons/io";
import { MdLocationOn } from "react-icons/md";
import { AiOutlineInstagram } from "react-icons/ai";
import { AiFillGoogleCircle } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";
import { GiHamburgerMenu } from "react-icons/gi"
import Pic2 from "./Pic2.jpg";
import Pic3 from "./Pic3.jpg";
import girl from "./girl.jpg";

const Home = () => {
  return (
    <div>
      <div className="master-div">
        <div className="green-side">
          <p className="p-1">
            Free clothes
            <br /> for those who
            <br /> care of nature
          </p>
          <p className="p-2">
            Get <span>1 point for 1 kilo of plastic</span> which you bring to
            our <br /> collection points. Then choose any clothes <br /> of
            recycled materials for our catalog
          </p>
          <button>VIEW CATALOG</button>
          <div className="circle">
            Dress made <br /> from recycled <br /> materials <br />
            <span className="points">16 points</span>
          </div>
          <div className="bottom-div">
            <MdLocationOn className="loca" />
            <p className="loca-text">
              <span>The nearest plastic collection point</span>
              <br /> 5542 Thundwerbird La Jolla
            </p>
          </div>
        </div>
        {/* <div className="image">
          <img src={Pic3} alt="" className="mid-pic" />
        </div> */}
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
          <img src={girl} alt="" className="pica" />
          <p className="seclast-p">
            {" "}
            <span>Cotton made pants with top</span> <br /> 12 points{" "}
          </p>
          <div className="last-div">
            <p className="last-p">
              {" "}
              <span>1 extra point</span> for sharing{" "}
            </p>
            <BsFacebook />
            <AiFillGoogleCircle />
            <AiOutlineInstagram className="ig" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
