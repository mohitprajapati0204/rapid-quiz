import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import CategoryPage from "../pages/CategoryPage";
import QuizTest from "../pages/QuizTest";

export default function AppRoutes() {
  const location = useLocation();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/category" element={<CategoryPage />} />
      <Route path="/test" element={<QuizTest state={location.state} />} />
    </Routes>
  );
}
