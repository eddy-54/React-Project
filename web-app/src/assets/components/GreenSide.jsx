import { MdLocationOn } from "react-icons/md";
import { NavLink } from "react-router-dom";

const GreenSide = () => {
  return (
    <div className="green-side">
      <p className="p-1">
        Free clothes
        <br className="br"/> for those who
        <br className="br"/> care of nature
      </p>
      <p className="p-2">
        Get <span>1 point for 1 kilo of plastic</span> which you bring to our
        <br className="br"/> collection points. Then choose any clothes <br /> of recycled
        materials for our catalog
      </p>
      <button className="catalog-btn"><NavLink to="/catalog" >
                  VIEW CATALOG
                </NavLink></button>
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
  );
};

export default GreenSide;
