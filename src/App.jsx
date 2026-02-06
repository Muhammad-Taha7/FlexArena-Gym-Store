import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./Components/Navbar";

// Pages imports
import {Home} from "./Pages/Home";
import {Collection} from "./Pages/Collection";
import {About} from "./Pages/About";
import {Contact} from "./Pages/Contact";
import { Footer } from "./Components/Footer";


export const App = () => {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
};
