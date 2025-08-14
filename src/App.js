import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar.js";
import Home from "./Home.js";
import AllMeals from "./AllMeals.js";
import MealDetail from "./MealDetail.js";
import Favourites from "./Favourites.js";
import Footer from "./Footer.js";

function App() {
  return (
    <div>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/meals" element={<AllMeals />} />
          <Route path="/meals/:id" element={<MealDetail />} />
          <Route path="/favourites" element={<Favourites />} />
        </Routes>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
