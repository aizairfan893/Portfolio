import "../styles/About.css";

function About() {
  return (
    <section className="about" id="about">

      <h1>About Me</h1>

      <p>
        Hello! I'm <strong>Aiza Irfan</strong>, a BS Information Technology
        student at NUTECH University with a strong interest in Artificial
        Intelligence, Machine Learning, and Frontend Development.

        <br /><br />

        I enjoy building intelligent software solutions that solve real-world
        problems. My projects include AI-powered architectural planning,
        machine learning prediction systems, ATM fraud detection, and
        full-stack web applications.

        <br /><br />

        I am currently learning React.js to become a professional Frontend
        Developer while continuously improving my skills in Python,
        JavaScript, databases, and AI technologies.
      </p>

      <div className="education-box">

        <h2>Education</h2>

        <p><strong>BS Information Technology</strong></p>

        <p>NUTECH University Islamabad</p>

        <p>CGPA: 3.25</p>

      </div>

    </section>
  );
}

export default About;