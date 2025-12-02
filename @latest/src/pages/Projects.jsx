import React from "react";
import "./Projects.css";

const projects = [
  {
    title: "To-Do List",
    description: "A simple and interactive To-Do List app built with HTML, CSS, and JavaScript to manage daily tasks efficiently.",
    position: "left",
    link: "#"
  },
  {
    title: "Tourism Website",
    description: "A responsive tourism website showcasing popular destinations, built with HTML, CSS, and JavaScript for travel enthusiasts.",
    position: "right",
    link: "#"
  },
  {
    title: "College Project",
    description: "A React website built as a college project to demonstrate practical skills in web development.",
    position: "center",
    link: "#"
  }
];

const Projects = () => {
  return (
    <div className="projects-container">
      <h1>My Projects</h1>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className={`project-card ${project.position}`}>
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            {project.link !== "#" && (
              <a href={project.link} target="_blank" rel="noopener noreferrer">
                View Project
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
