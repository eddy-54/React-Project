import { useState } from "react";
import "./CatalogPage.css";

const CatalogPage = ({ userPoints, cart, setCart }) => {
  const [catalogItems] = useState([
    {
      id: 1,
      imagePath: "/images/Recyclingdress.jpeg",
      name: "Dress",
      description: "Dress made from recycled cardboard paper and plastic bags",
      points: 25,
    },
    {
      id: 2,
      imagePath: "/images/girl.jpg",
      name: "Pants",
      description: "Cotton made pants with top",
      points: 12,
    },
    {
      id: 3,
      imagePath: "/images/Más _detalles_para_hacerlo.jpeg",
      name: "Dress",
      description: "Recycled dress from plastic feathers",
      points: 18,
    },
    {
      id: 4,
      imagePath: "/images/img.jpeg",
      name: "Dress",
      description: "Dress made from discarded pieces of cloth",
      points: 10,
    },
    {
      id: 5,
      imagePath: "/images/images.jpeg",
      name: "Dress",
      description: "Dress made from recycled newspaper",
      points: 20,
    },
    {
      id: 6,
      imagePath: "/images/blackGirl.jpeg",
      name: "Two Piece",
      description: "Organic cotton top and skirt",
      points: 15,
    },
    {
      id: 7,
      imagePath: "/images/fresh guy.jpeg",
      name: "3/4 Shorts",
      description: "Shorts made from recycled plasic",
      points: 22,
    },
    {
      id: 8,
      imagePath: "/images/images (1).jpeg",
      name: "Dress",
      description: "Dress made from recycled plasic",
      points: 22,
    },
    {
      id: 9,
      imagePath: "/images/images (3).jpeg",
      name: "Dress",
      description: "Dress made from recycled decorative plastic",
      points: 22,
    },
    {
      id: 10,
      imagePath: "/images/images (2).jpeg",
      name: "Dress",
      description: "Dress made from abandonded posters",
      points: 22,
    },
    {
      id: 11,
      imagePath: "/images/Everyday Lifestyle.jpeg",
      name: "Two Piece",
      description: "Two piece made from recycled paper",
      points: 22,
    },
  ]);

  const addToCart = (selectedItem) => {
    setCart([...cart, selectedItem]);
  };
  return (
    <div className="catalog">
      <h1>Catalog</h1>
      <p>Browse our available products and collections.</p>
      <p>
        You have <span className="points">{userPoints} points</span> available.
      </p>

      {/* <div className="catalog-items">
        {catalogItems.map((item) => (
          <div key={item.id} className="catalog-item">
            <img src={item.imagePath} alt={item.name} />
            <h2>{item.name}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div> */}
      <div className="catalog-container">
        {/* SIDEBAR */}
        {/* <aside className="catalog-sidebar">
          <h3>Filters</h3>
          <ul>
            <li className="sidebar-list">All Items</li>
            <li className="sidebar-list">Dresses</li>
            <li className="sidebar-list">Outerwear</li>
            <li className="sidebar-list">Accessories</li>
          </ul>
        </aside> */}
        <div className="product-grid">
          {/* This is where the React magic happens! */}
          {catalogItems.map((item, index) => (
            <div
              className="product-card"
              key={item.id}
              style={{ "--card-index": index }}
            >
              <img src={item.imagePath} alt={item.name} />
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              <p className="point-price">{item.points} Points</p>

              {/* Conditional rendering: if it costs more than the user has, disable the button! */}
              <button
                className="redeem-btn"
                disabled={item.points > userPoints}
                onClick={() => addToCart(item)}
              >
                {item.points > userPoints ? "Need More Points" : "Redeem Item"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CatalogPage;
