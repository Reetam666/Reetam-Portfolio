import React from "react";
import "./About.css";
import { FaFilm, FaTv, FaCode, FaCloud, FaLinux, FaGlobe, FaHistory } from "react-icons/fa";

const About = () => {
  return (
    <div className="about-container">
      <h1>Hi, I'm Reetam Gurung</h1>

      <p>
        I'm from the beautiful city of <strong>Gangtok, Sikkim</strong>.  
        I love watching movies and series <FaFilm className="icon" /> <FaTv className="icon" />, 
        exploring politics—especially geopolitics <FaGlobe className="icon" />, 
        and learning history <FaHistory className="icon" /> to understand the world better.  
        Coding and learning new technologies <FaCode className="icon" /> has always been a passion of mine, 
        and recently I've been focusing on <strong>cloud computing</strong> <FaCloud className="icon" /> 
        and <strong>Linux</strong> <FaLinux className="icon" /> to expand my technical skills.
      </p>

      <p>
        I enjoy combining my curiosity about the world with my technical interests.  
        Whether it's building projects, exploring new technologies, or understanding complex global systems, 
        I strive to learn and grow every day.  
        My goal is to merge knowledge, creativity, and technology to make meaningful contributions 
        and continue evolving both personally and professionally.
      </p>
    </div>
  );
};

export default About;
