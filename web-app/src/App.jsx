import { Routes, Route } from "react-router-dom";
import Navbar from "./assets/components/Navbar";
import WhoWeAre from "./assets/components/WhoWeAre";
import CatalogPage from "./pages/CatalogPage";
import CollectionPointsPage from "./pages/CollectionPointsPage";
import "./App.css";

function App() {
  return (
    <div className="body">
      <Navbar />
      <Routes>
        <Route path="/" element={<WhoWeAre />} />

        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/collection-points" element={<CollectionPointsPage />} />
      </Routes>
    </div>
  );
}

export default App;
