import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <h2>Aiza Irfan</h2>

      <p>
        Frontend Developer | React Learner | AI & Machine Learning Enthusiast
      </p>

      <div className="footer-links">

        <a
          href="https://github.com/aizairfan893"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a href="mailto:aizairfan927@gmail.com">
          Email
        </a>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Aiza Irfan. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;