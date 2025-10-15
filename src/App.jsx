import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./components/HomePage";
import AdminPage from "./pages/AdminPage";
// import StateLogin from "./pages/Ngo";
import Footer from "./components/Footer";
import Ngo from "./pages/Ngo";

function App() {
  return (
   <>
      <Navbar />
      
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/Ngo" element={<Ngo/>} />
        </Routes>
      <Footer/>
   </>
    
  );
}

export default App;
