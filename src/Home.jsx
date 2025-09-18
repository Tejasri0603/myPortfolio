import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; 
import profilePic from "./images/tej.jpg";

function Home() {
  return (
    <section className="home d-flex flex-column align-items-center justify-content-center text-center">
      {/* Profile / Avatar */}
      <img
        src={profilePic}
        alt="Tejasri"
        className="profile-pic mb-3"
      />

      {/* Heading */}
      <h1 className="fw-bold">Hi, I'm Tejasri 👋</h1>
      
      {/* Typing Animation */}
      <p className="typing-text">
        <span>Software Developer | Java | React | SQL</span>
      </p>

      {/* Button */}
      <Link to="/projects" className="btn btn-primary btn-lg mt-3 shadow">
        🚀 View My Projects
      </Link>
    </section>
  );
}

export default Home;
