import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import { useState } from "react";

const App = () => {
  const [darkMode, setDarkMode] = useState (true)
  return (
    <div className="min-h-screen text-white">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode}/>

      <Routes>
        <Route path="/" element={<Hero darkMode={darkMode} setDarkMode={setDarkMode}/>} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default App;