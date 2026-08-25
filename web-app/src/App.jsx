import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./assets/components/Navbar";
import WhoWeAre from "./assets/components/WhoWeAre";
import CatalogPage from "./pages/CatalogPage";
import CollectionPointsPage from "./pages/CollectionPointsPage";
import DeliveryPage from "./pages/DeliveryPage";
import Orders from "./pages/Orders";
import "./App.css";

function App() {
  const [userPoints] = useState(100);
  const [cart, setCart] = useState([]);
  return (
    <div className="body">
      <Navbar userPoints={userPoints} cart={cart} />
      <Routes>
        <Route path="/" element={<WhoWeAre userPoints={userPoints} />} />

        <Route
          path="/catalog"
          element={
            <CatalogPage
              userPoints={userPoints}
              cart={cart}
              setCart={setCart}
            />
          }
        />
        <Route
          path="/collection-points"
          element={<CollectionPointsPage userPoints={userPoints} />}
        />
        <Route
          path="/delivery"
          element={<DeliveryPage userPoints={userPoints} setCart={setCart} />}
        />
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </div>
  );
}

export default App;
