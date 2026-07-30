import "../styles/Hero.css";
import profile from "../assets/aiza.jpeg";

function Hero() {
  const downloadCV = () => {
    const link = document.createElement("a");
    link.href = "/CV.pdf";
    link.download = "CV.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="hero">
      <div className="hero-left">
        <h1>Hello, I'm</h1>

        <h2>Aiza Irfan</h2>

        <h3>Aspiring Software & AI Developer</h3>

        <p>
          BS Information Technology student at NUTECH University with a passion
          for Artificial Intelligence, Machine Learning, and Frontend
          Development. I build intelligent AI applications and modern
          responsive web interfaces using React, JavaScript, Python, and
          Machine Learning.
        </p>

        <div className="hero-buttons">
          <button
            onClick={() =>
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            View Projects
          </button>

          <button onClick={downloadCV}>
            Download CV
          </button>
        </div>
      </div>

      <div className="hero-right">
        <img src={profile} alt="Aiza Irfan" />
      </div>
    </section>
  );
}

export default Hero;