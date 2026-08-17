import { Routes, Route } from "react-router-dom";
import { useState } from "react"
import Navbar from "./assets/components/Navbar";
import WhoWeAre from "./assets/components/WhoWeAre";
import CatalogPage from "./pages/CatalogPage";
import CollectionPointsPage from "./pages/CollectionPointsPage";
import DeliveryPage from "./pages/DeliveryPage";
import "./App.css";

function App() {
  const [userPoints, setUserPoints] = useState(100)
  return (
    <div className="body">
      <Navbar userPoints={userPoints} />
      <Routes>
        <Route path="/" element={<WhoWeAre userPoints={userPoints}/>} />

        <Route path="/catalog" element={<CatalogPage userPoints={userPoints} />} />
        <Route path="/collection-points" element={<CollectionPointsPage userPoints={userPoints} />} />
        <Route path="/delivery" element={<DeliveryPage userPoints={userPoints} />} />
      </Routes>
    </div>
  );
}

export default App;
