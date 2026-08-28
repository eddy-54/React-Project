import { useState } from "react";
import { IoIosArrowForward, IoIosArrowBack } from "react-icons/io";
import { AiOutlineInstagram, AiFillGoogleCircle } from "react-icons/ai";
import { BsFacebook } from "react-icons/bs";

const BrownSide = () => {
  const [imageArray, setImageArray] = useState([
    {
      id: 1,
      imagePath: "/images/Recyclingdress.jpeg",
      name: "dress made from recycled cardboard paper and plastic bags",
      points: "25",
    },
    {
      id: 2,
      imagePath: "/images/girl.jpg",
      name: "cotton made pants with top",
      points: "12",
    },
    {
      id: 3,
      imagePath: "/images/Más _detalles_para_hacerlo.jpeg",
      name: "recycled fabric jacket",
      points: "18",
    },
    {
      id: 4,
      imagePath: "/images/img.jpeg",
      name: "eco-friendly skirt",
      points: "10",
    },
    {
      id: 5,
      imagePath: "/images/images.jpeg",
      name: "dress made from recycled newspaper",
      points: "20",
    },
    {
      id: 6,
      imagePath: "/images/blackGirl.jpeg",
      name: "organic cotton dress",
      points: "15",
    },
    {
      id: 7,
      imagePath: "/images/fresh guy.jpeg",
      name: "sustainable trousers",
      points: "22",
    },
    {
      id: 8,
      imagePath: "/images/images (6).jpeg",
      name: "sustainable trousers",
      points: "17",
    },
    {
      id: 9,
      imagePath: "/images/images (5).jpeg",
      name: "sustainable trousers",
      points: "11",
    },
  ]);
  // const [arrowState, setArrowState] = useState(false);
  // function changeArrowState() {
  //   setArrowState(!arrowState);
  // }
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(null); // 'next' or 'prev' to control animation
  function nextImage() {
    setDirection("next");
    setCurrentIndex((prevIndex) => (prevIndex + 1) % imageArray.length);
  }
  function prevImage() {
    setDirection("prev");
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + imageArray.length) % imageArray.length,
    );
  }
  // useEffect(() => {
  //   if (arrowState) {
  //     setCurrentIndex((prevIndex) => (prevIndex + 1) % imageArray.length);
  //   } else {
  //     setCurrentIndex((prevIndex) => (prevIndex - 1 + imageArray.length) % imageArray.length);
  //   }
  // }, [arrowState, imageArray.length]);

  return (
    <div className="brown-side">
      <p className="p1-text">
        You got a <span>10% bonus</span> as a loyal user
      </p>
      <div className="mini-div">
        <div className="arrows">
          <IoIosArrowBack className="arrow-1" onClick={prevImage} />
          <IoIosArrowForward className="arrow-2" onClick={nextImage} />
        </div>
        <div className="five">
          <span className="num">{currentIndex + 1}</span>/
          {imageArray.length < 10 ? `0${imageArray.length}` : imageArray.length}
        </div>
      </div>
      <img
        key={imageArray[currentIndex].id}
        src={imageArray[currentIndex].imagePath}
        alt=""
        className={`pica ${direction === "next" ? "slide-next" : direction === "prev" ? "slide-prev" : ""}`}
      />
      <p className="seclast-p">
        <span>{imageArray[currentIndex].name}</span> <br />{" "}
        {imageArray[currentIndex].points} points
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
