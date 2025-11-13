import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGithub } from "react-icons/fa";
import { SiTailwindcss, SiReactrouter, SiNetlify } from "react-icons/si";

const Skills = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 text-center pt-0">
      <h2 className="text-4xl font-bold mb-10 text-gray-800">My Skills</h2>

      {/* 2-line grid layout */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 justify-center px-6 max-w-5xl mx-auto">
        {/* HTML */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <FaHtml5 className="text-orange-500 text-5xl mb-2" />
          <span className="badge badge-primary text-base">HTML</span>
        </div>

        {/* CSS */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <FaCss3Alt className="text-blue-500 text-5xl mb-2" />
          <span className="badge badge-secondary text-base">CSS</span>
        </div>

        {/* JavaScript */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <FaJs className="text-yellow-400 text-5xl mb-2" />
          <span className="badge badge-accent text-base">JavaScript</span>
        </div>

        {/* React */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <FaReact className="text-blue-400 text-5xl mb-2" />
          <span className="badge badge-info text-base">React</span>
        </div>

        {/* Tailwind */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <SiTailwindcss className="text-sky-400 text-5xl mb-2" />
          <span className="badge badge-success text-base">Tailwind</span>
        </div>

        {/* React Router */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <SiReactrouter className="text-red-500 text-5xl mb-2" />
          <span className="badge badge-error text-base">React Router</span>
        </div>

        {/* GitHub */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <FaGithub className="text-gray-700 text-5xl mb-2" />
          <span className="badge badge-warning text-base">GitHub</span>
        </div>

        {/* Netlify */}
        <div className="card bg-base-100 shadow-lg transform hover:scale-110 transition-all duration-300 ease-in-out w-32 h-32 flex flex-col items-center justify-center border border-gray-200">
          <SiNetlify className="text-cyan-500 text-5xl mb-2" />
          <span className="badge badge-info text-base">Netlify</span>
        </div>
      </div>
    </section>
  );
};

export default Skills;

