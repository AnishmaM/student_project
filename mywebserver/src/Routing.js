import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './style/Home';
import About from './style/About';
import Contact from './style/Contact';

function Routing() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div>Page Not Found</div>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default Routing;
