import React from "react";
import "./Home.css";
import profilePic from "../assets/profile.jpg"; // path to your photo

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
   <img src= "https://image2url.com/images/1764658642700-783d3b5d-f3d0-41d5-b34f-aa64194c6168.jpg" alt="Another Profile" className="hero-img" />
          <div className="hero-text">
            <h1>Hello, I'm Reetam Gurung</h1>
            <p>I'm a BCA Software Development student | Building Web & Mobile Apps</p>
            <a href="/projects" className="btn">See My Work</a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
