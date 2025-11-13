import React from "react";
import Project1 from "../assets/project1.png";
import Project2 from "../assets/project2.png";
import Project3 from "../assets/project3.jpg";

const projects = [
  {
    title: "A Doctor Appointment Website",
    description:
      "A responsive doctor appointment web app built with React, Tailwind, and DaisyUI. Users can explore doctors, view profiles, and book appointments through an easy and modern interface.",
    image: Project1,
    liveLink: "https://tubular-cajeta-92c361.netlify.app/",
    codeLink: "https://github.com/fariyadiya22/Doctor_project",
  },
  {
    title: "Create a Simple Page",
    description:
      "A fully responsive landing page designed with HTML and Tailwind CSS. Focused on modern design principles, smooth layout, and mobile-friendly responsiveness.",
    image: Project2,
    liveLink: "https://fariyadiya22.github.io/Project-08/",
    codeLink: "https://github.com/fariyadiya22/Project-08",
  },
  {
    title: "Weather App",
    description:
      "A simple weather forecast web app using OpenWeather API with a clean and modern UI.",
    image: Project3,
    liveLink: "https://starlit-moonbeam-2c82fb.netlify.app/",
    codeLink: "https://github.com/fariyadiya22/CoffeeShop_Theme",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 bg-base-200 text-center">
      <h2 className="text-4xl font-bold mb-12">My Projects</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto px-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="card bg-base-100 shadow-xl hover:shadow-[0_0_15px_#60a5fa] transform transition duration-300 hover:scale-105"
          >
            <figure>
              <img
                src={project.image}
                alt={project.title}
                className="rounded-t-xl h-56 w-full object-cover"
              />
            </figure>
            <div className="card-body">
              <h3 className="card-title text-xl font-bold">{project.title}</h3>
              <p className="text-sm text-gray-500">{project.description}</p>
              <div className="card-actions justify-center mt-4">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  Live Demo
                </a>
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
