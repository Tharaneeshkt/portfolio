import "./App.css";

function App() {
  return (
    <div className="portfolio">

      <header className="hero">
        <h1>
          Hi, I'm <span>Tharaneesh</span>
        </h1>

        <h2>Electronics & Instrumentation Engineering Student</h2>

        <p>
          Passionate about Full Stack Development, IoT, Embedded Systems,
          Automation, and building innovative solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="#contact" className="btn">
            Contact Me
          </a>
        </div>
      </header>

      <section id="about">
        <h2>About Me</h2>

        <p>
          I am an Electronics and Instrumentation Engineering student
          interested in Web Development, IoT, Embedded Systems,
          Automation, and Software Engineering.
        </p>
      </section>

      <section id="skills">
        <h2>Skills</h2>

        <div className="skills-grid">
          <div>HTML</div>
          <div>CSS</div>
          <div>JavaScript</div>
          <div>React</div>
          <div>Node.js</div>
          <div>Express.js</div>
          <div>MongoDB</div>
          <div>C</div>
          <div>Java</div>
          <div>Python</div>
          <div>Git</div>
          <div>GitHub</div>
        </div>
      </section>

      <section id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Attendance Management System</h3>
          <p>
            Full Stack MERN application for managing student attendance
            records efficiently.
          </p>
        </div>

        <div className="project-card">
          <h3>Smart Door Lock System</h3>
          <p>
            Fingerprint-based security system using embedded technologies.
          </p>
        </div>

        <div className="project-card">
          <h3>Smart Nutrient Monitoring System</h3>
          <p>
            IoT-based hydroponic farming solution with automatic nutrient
            monitoring and dosing.
          </p>
        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>

        <p>Email: tharaneeshkt@gmail.com</p>
        <p>Location: Tamil Nadu, India</p>

        <div className="social-links">
          <a
            href="https://github.com/Tharaneeshkt"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <p>© 2026 Tharaneesh. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;