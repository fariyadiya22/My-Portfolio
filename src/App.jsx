import React from "react";
import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import Projects from "./Components/Projects";
import Footer from "./Components/Footer";
import Skills from "./Components/Skills";

function App() {
  return (
    <div className="min-h-screen bg-base-100 text-base-content">
      <Navbar />
      <Banner />
      <Skills />
      <Projects />
      <Footer />
    </div>
  );
}

export default App;
