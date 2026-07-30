import "../styles/Skills.css";

function Skills() {

  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Python",
    "GitHub",
    "Machine Learning",
    "AI",
    "C++",
    "Assembly Language",
    "MongoDB"

  ];

  return (
    <section id="skills" className="skills">

      <h1>My Skills</h1>

      <div className="skills-container">

        {skills.map((skill) => (
          <div className="skill-card">
            {skill}
          </div>
        ))}

      </div>

    </section>
  );
}

export default Skills;