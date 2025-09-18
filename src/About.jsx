import React from "react";
import "./About.css"; 
import profilePic from "./images/tej.jpg"; 

function About() {
  return (
    <div className="container mt-5 about">
      <div className="row align-items-center">
        {/* Left: Profile Image */}
        <div className="col-md-4 text-center">
          <img
            src={profilePic}
            alt="Tejasri"
            className="about-pic img-fluid rounded-circle shadow"
          />
        </div>

        {/* Right: About Content */}
        <div className="col-md-8">
          <h2 className="fw-bold mb-3">About Me</h2>
          <p className="lead">
            I’m a passionate <span className="highlight">Software Developer</span> 
            skilled in <strong>Java, Spring Boot, React.js, and SQL</strong>.  
            I enjoy building <span className="highlight">full-stack web applications</span> 
            and continuously learning new technologies to stay updated.
          </p>

          {/* Skills Badges */}
          <div className="mb-3">
            <span className="badge bg-primary me-2">Java</span>
            <span className="badge bg-success me-2">Spring Boot</span>
            <span className="badge bg-warning text-dark me-2">React</span>
            <span className="badge bg-info text-dark">SQL</span>
          </div>

          {/* CV Button */}
          <a
            href="/TejasriResume.pdf" // put your resume inside "public" folder
            className="btn btn-outline-dark mt-3"
            download
          >
            📄 Download CV
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;

