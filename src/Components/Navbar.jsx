import React from "react";

const Navbar = () => {
  return (
    <nav className=" text-black flex justify-between items-center p-4">
      <div className="text-2xl font-bold"><img className="h-10 w-30" src="/src/assets/name logo.png" alt="" /></div> 
      <div className="space-x-4">
        <a href="#about" className="hover:text-primary">Skills</a>
        <a href="#projects" className="hover:text-primary">Projects</a>
        <a href="#contact" className="btn  btn-sm">Contact</a>  
      </div>
    </nav>
  );
};

export default Navbar;
