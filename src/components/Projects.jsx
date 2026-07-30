import { useState } from "react";
import "../styles/Projects.css";
import projects from "../data/Projects";

function ProjectImage({ images, title }) {
  const [current, setCurrent] = useState(0);

  if (!images || images.length === 0) {
    return (
      <div className="project-image">
        <span>Image Coming Soon</span>
      </div>
    );
  }

  const next = () => setCurrent((prev) => (prev + 1) % images.length);
  const prev = () =>
    setCurrent((prevIndex) => (prevIndex - 1 + images.length) % images.length);

  return (
    <div className="project-image">
      <img src={images[current]} alt={`${title} screenshot ${current + 1}`} />

      {images.length > 1 && (
        <>
          <button className="img-nav left" onClick={prev}>
            ‹
          </button>

          <button className="img-nav right" onClick={next}>
            ›
          </button>

          <div className="img-dots">
            {images.map((_, index) => (
              <span
                key={index}
                className={index === current ? "dot active" : "dot"}
                onClick={() => setCurrent(index)}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Projects() {
  return (
    <section id="projects" className="projects">
      <h1>My Projects</h1>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>

            {/* Award Badge */}
            {project.award && (
              <div className="award-badge">
                {project.award}
              </div>
            )}

            <ProjectImage
              images={project.images}
              title={project.title}
            />

            <h2>{project.title}</h2>

            <p>{project.description}</p>

            <div className="tech-tags">
              {project.tech.map((skill, index) => (
                <span key={index}>{skill}</span>
              ))}
            </div>

            <div className="project-buttons">
              <button onClick={() => window.open(project.github, "_blank")}>
                View Code
              </button>

              <button onClick={() => window.open(project.demo, "_blank")}>
                Live Demo
              </button>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;