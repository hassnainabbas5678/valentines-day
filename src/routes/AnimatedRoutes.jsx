import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Cover from "../pages/Cover";
import Gallery from "../pages/Gallery";
import Letter from "../pages/Letter";
import Lilies from "../pages/Lilies";
import FinalSurprise from "../pages/FinalSurprise";

export default function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Cover />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/letter" element={<Letter />} />
        <Route path="/lilies" element={<Lilies />} />
        <Route path="/surprise" element={<FinalSurprise />} />
      </Routes>
    </AnimatePresence>
  );
}
