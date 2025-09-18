import React from "react";

function Projects() {
  const projectList = [
    {
      title: "Smart Event Planner & Reminder System",
      description:
        "A full-stack web application for creating, managing, and reminding community events. Built using Java, Spring Boot, Hibernate, React, and MySQL.",
      tech: ["Java", "Spring Boot", "Hibernate", "React", "MySQL"],
    },
    {
      title: "Movie App",
      description:
        "A React application that fetches real-time movie data from the TMDB API, with carousel, responsive design, and Bootstrap styling.",
      tech: ["React", "TMDB API", "Bootstrap"],
    },
    {
      title: "Music App",
      description:
        "A React app that displays albums with previews and enables audio playback. Responsive design with Bootstrap components.",
      tech: ["React", "Bootstrap", "Audio API"],
    },
  ];

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">🚀 My Projects</h2>
      <div className="row">
        {projectList.map((project, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow-lg border-0 h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{project.title}</h5>
                <p className="card-text text-muted">{project.description}</p>
                <div className="mt-auto">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="badge bg-primary me-2 mb-2"
                      style={{ fontSize: "0.8rem" }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects;
