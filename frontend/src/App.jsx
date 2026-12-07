import { useState } from "react";
import axios from "axios";
import {
  FaGithub, FaLinkedin, FaReact, FaNodeJs, FaDatabase,
  FaCode, FaExternalLinkAlt, FaBars, FaTimes, FaArrowUp
} from "react-icons/fa";

const projects = [
  {
    number: "01",
    name: "E-commerce Website",
    description: "A full-stack shopping experience with product browsing, cart interactions and a REST API.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/gowtham6282/ecommercesite.git",
    demo: "https://ecommercesite-ochre.vercel.app/"
  },
  {
    number: "02",
    name: "Weather App",
    description: "A responsive weather application providing real-time forecasts and location-based information.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/gowtham6282/weather.git",
    demo: "https://weather-indpro.vercel.app/"
  },
  {
    number: "03",
    name: "Expense Tracker",
    description: "A simple expense tracking application with budgeting features and data visualization.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/gowtham6282/expensetracker.git",
    demo: "https://expensetracker-indpro.vercel.app/"
  }
];

const skills = [
  { name: "HTML & CSS", detail: "Responsive layouts", icon: <FaCode /> },
  { name: "JavaScript", detail: "Modern ES6+", icon: <FaCode /> },
  { name: "React.js", detail: "Component-based UI", icon: <FaReact /> },
  { name: "Node.js", detail: "Server-side JavaScript", icon: <FaNodeJs /> },
  { name: "Express.js", detail: "REST API development", icon: <FaCode /> },
  { name: "MongoDB", detail: "NoSQL database", icon: <FaDatabase /> }
];

function App() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [sending, setSending] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const updateForm = (event) => {
    setForm(current => ({ ...current, [event.target.name]: event.target.value }));
  };

  const submitForm = async (event) => {
    event.preventDefault();
    setSending(true);
    setStatus({ type: "", text: "" });
    try {
      const baseUrl = import.meta.env.VITE_API_URL || "http://localhost:5000";
      const response = await axios.post(`${baseUrl}/api/contact`, form);
      setStatus({ type: "success", text: response.data.message });
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      setStatus({
        type: "error",
        text: error.response?.data?.message || "Unable to send. Check that the backend and MongoDB are running."
      });
    } finally {
      setSending(false);
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="header">
        <nav className="nav container">
          <a className="brand" href="#home" onClick={closeMenu}>GOWTHAM<span></span></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {["Home", "About", "Skills", "Projects", "Contact"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
          </div>
          <a className="nav-cta" href="#contact">Let's talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero container" id="home">
          <div className="row align-items-center gy-4">
            <div className="hero-copy col-12 col-lg-7">
              <div className="eyebrow"><span className="status-dot" /> AVAILABLE TO LEARN & BUILD</div>
              <p className="intro">Hello, I'm Gowtham</p>
              <h1>Building digital<br /><span>experiences</span> that work.</h1>
              <p className="hero-description">
                I'm an aspiring MERN Stack Developer interested in creating clean,
                responsive and useful web applications from idea to deployment.
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#projects">Explore my work <span>↗</span></a>
                <a className="button secondary" href="#contact">Get in touch</a>
              </div>
              <div className="social-links">
                <a href="https://github.com/gowtham6282" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
                <a href="https://www.linkedin.com/in/gowtham-k-7357b2428" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
                <span className="social-line" />
                <span className="social-caption">Connect with me</span>
              </div>
            </div>
            <div className="hero-art col-12 col-lg-5" aria-label="Developer code illustration">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="code-window">
                <div className="window-top"><i /><i /><i /><span>developer.js</span></div>
                <div className="code-lines">
                  <p><b>01</b> <span className="code-purple">const</span> developer = {'{'}</p>
                  <p><b>02</b> &nbsp; name: <span className="code-green">'Gowtham'</span>,</p>
                  <p><b>03</b> &nbsp; role: <span className="code-green">'MERN Stack Developer'</span>,</p>
                  <p><b>04</b> &nbsp; passion: <span className="code-green">'Building Web Applications'</span></p>
                  <p><b>05</b> {'}'}</p>
                  <p className="code-cursor"><b>06</b> <span className="code-purple">// Let's build something</span></p>
                </div>
              </div>
              <div className="floating-chip chip-react"><FaReact /> React</div>
              <div className="floating-chip chip-node"><FaNodeJs /> Node.js</div>
              <div className="hero-glow" />
            </div>
          </div>
          <a className="scroll-hint" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
        </section>

        <section className="section container" id="about">
          <div className="section-heading">
            <p className="eyebrow">01 / ABOUT</p>
            <h2>A little about <span>me.</span></h2>
          </div>
          <div className="about-layout row align-items-center g-4 g-lg-5">
            <div className="col-12 col-md-5"><div className="about-mark">G<span>.</span></div></div>
            <div className="about-copy col-12 col-md-7">
              <h3>Curious mind. Practical builder.</h3>
              <p>
                I'm Gowtham, an aspiring full-stack web developer focused on the
                JavaScript ecosystem. I enjoy understanding how the frontend,
                backend, APIs and databases connect to make a complete application.
              </p>
              <p>
                I'm continuously improving my skills through hands-on projects,
                learning by building and solving real development problems.
              </p>
              <div className="about-facts">
                <div><strong>06+</strong><span>Core technologies</span></div>
                <div><strong>03</strong><span>Project concepts</span></div>
                <div><strong>100%</strong><span>Learning mindset</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-muted" id="skills">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">02 / TOOLKIT</p>
              <h2>Technologies I <span>use.</span></h2>
              <p className="section-subtitle">The tools I'm learning and using to build modern web applications.</p>
            </div>
            <div className="skills-grid row g-3">
              {skills.map((skill, index) => (
                <div className="col-6 col-lg-4" key={skill.name}>
                  <article className="skill-card h-100">
                    <div className="skill-top"><span>0{index + 1}</span><div className="skill-icon">{skill.icon}</div></div>
                    <h3>{skill.name}</h3>
                    <p>{skill.detail}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="projects">
          <div className="section-heading project-heading">
            <div><p className="eyebrow">03 / SELECTED WORK</p><h2>Things I've been <span>building.</span></h2></div>
            <p className="section-subtitle">A selection of projects and concepts from my learning journey.</p>
          </div>
          <div className="projects-grid row g-3 g-lg-4">
            {projects.map(project => (
              <div className="col-12 col-sm-6 col-lg-4" key={project.number}>
                <article className="project-card h-100">
                  <div className="project-visual">
                    <span className="project-number">{project.number} / 03</span>
                    <div className="project-symbol">{project.number === "01" ? "◇" : project.number === "02" ? "⌂" : "✳"}</div>
                    <span className="project-label">PROJECT</span>
                  </div>
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                    <div className="project-links">
                      <a href={project.github} target="_blank" rel="noreferrer">GitHub <FaGithub /></a>
                      <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`View live ${project.name}`}>Live Project <FaExternalLinkAlt /></a>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
          <p className="edit-note">Replace the sample project descriptions and links with your actual completed work before publishing.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="container">
          <div className="contact-layout row g-4 g-lg-5">
            <div className="contact-copy col-12 col-lg-5">
              <p className="eyebrow">04 / CONTACT</p>
              <h2>Have a project<br />in <span>mind?</span></h2>
              <p>Have an idea, opportunity or just want to connect? Send me a message.</p>
              <a className="contact-email" href="mailto:gowthamkarthikff@gmail.com">gowtham@gmail.com  ↗</a>
            </div>
            <form className="contact-form col-12 col-lg-7" onSubmit={submitForm}>
              <label>Your name<input name="name" value={form.name} onChange={updateForm} placeholder="Enter your name" required maxLength="80" /></label>
              <label>Email address<input name="email" type="email" value={form.email} onChange={updateForm} placeholder="you@example.com" required maxLength="254" /></label>
              <label>Your message<textarea name="message" value={form.message} onChange={updateForm} placeholder="Tell me about your idea..." required maxLength="3000" rows="4" /></label>
              <button className="button primary submit-button" type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send message ↗"}
              </button>
              {status.text && <p className={`form-status ${status.type}`} role="status">{status.text}</p>}
            </form>
          </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <a className="brand" href="#home">GOWTHAM<span></span></a>
          <p>Designed & built with care · MERN Stack</p>
          <a className="back-top" href="#home" aria-label="Back to top"><FaArrowUp /></a>
        </div>
      </footer>
    </>
  );
}

export default App;
