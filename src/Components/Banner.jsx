import React from "react";
import ProfilePic from "../assets/Portfolio.jpg"; 


const Banner = () => {
  return (
    <section className=" text-black h-[500px] flex flex-col md:flex-row items-center justify-center px-6 md:px-20">
      
      
      <div className="md:w-1/2 text-center md:text-left mb-8 md:mb-0">
        <h1 className="text-5xl font-bold mb-4">FARIYAR JAHAN DIA</h1>
        
        
        <p className="text-lg mb-6 leading-relaxed">
        I’m a MERN Stack Front-End Developer and a passionate learner. I enjoy designing and developing websites with React, Tailwind CSS, and JavaScript. As a fresher, I’m excited to start my professional journey.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <a href="#projects" className="btn  bg-blue-900 text-white">View Projects</a>
          <a href="#contact" className="btn bg-black text-white">Contact Me</a>
        </div>
      </div>
      <div className="md:w-1/2 flex justify-center md:justify-end">
        <img 
          src={ProfilePic} 
          alt="Profile" 
          className="w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-white shadow-xl"
        />
       
      </div>

    </section>
  );
};

export default Banner;
