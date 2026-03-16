import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Markets from "./pages/Markets";
import Coin from "./pages/Coin";
import Portfolio from "./pages/Portfolio";
import News from "./pages/News";

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/markets" element={<Markets />} />

        <Route path="/coin/:id" element={<Coin />} />

        <Route path="/portfolio" element={<Portfolio />} />

        <Route path="/news" element={<News />} />

      </Routes>

    </BrowserRouter>
  );
}

export default App;