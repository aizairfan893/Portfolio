import "../styles/Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">
      <h1>Contact Me</h1>

      <p>
        I'm always open to internship opportunities, freelance projects,
        and collaborations. Feel free to reach out!
      </p>

      <div className="contact-container">

        <div className="contact-card">
          <h3>📧 Email</h3>
          <p>aizairfan927@gmail.com</p>
        </div>

        <div className="contact-card">
          <h3>📍 Location</h3>
          <p>Islamabad, Pakistan</p>
        </div>

        <div className="contact-card">
          <h3>💻 GitHub</h3>
          <a
            href="https://github.com/aizairfan893"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/aizairfan893
          </a>
        </div>

      </div>
    </section>
  );
}

export default Contact;