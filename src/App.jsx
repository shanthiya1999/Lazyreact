import React, { Suspense } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Home from "./Home";
//  import About from './About'
 const About = React.lazy(() => import("./About"));

function App() {
  return (
    <>
      <Suspense fallback={<h2>Loading...</h2>}> 
        <Routes>
          <Route path="/" element={<Navbar />} />
          <Route path="/home" element={<Home />} /> // normal
          <Route path="/about" element={<About />} /> // lazy
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
