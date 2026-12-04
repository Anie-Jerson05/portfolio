import React,{ useState } from "react";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaPhone, FaArrowUpRightFromSquare } from "react-icons/fa6";
import { skills } from "../data/skills";
import { projects } from "../data/projects";
import { certs } from "../data/certs";
import Contact from "./components/Contact";

export default function App() {
  const [gallery, setGallery] = useState(false),
    [selected, setSelected] = useState(null);
  return (
    <>
      <header>
        <a className="logo" href="#home">
          AJ<span>.</span>
        </a>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="pill" href="#contact">
          Let's talk ↗
        </a>
      </header>
      <main id="home">
        <section className="hero wrap">
          <div>
            <small className="eyebrow">OPEN TO FULL-STACK OPPORTUNITIES</small>
            <h1>
              Anie
              <br />
              Jerson<span>.</span>
            </h1>
            <h2>MERN Stack Developer</h2>
            <p>
              I build responsive web experiences with clean interfaces, reusable
              React components, and practical backend integrations.
            </p>
            <div className="actions">
              <a className="button" href="#work">
                Explore my work ↗
              </a>
              <a className="button light" href="#contact">
                Get in touch
              </a>
            </div>
            <small className="muted">
              BCA · Scott Christian College · 2026
            </small>
          </div>
          <div className="portrait">
            <img src="/images/profile.jpeg" alt="Anie Jerson" />
          </div>
        </section>
        <section id="about" className="section wrap">
          <small className="eyebrow">A LITTLE INTRODUCTION</small>
          <h2 className="heading">A bit about me</h2>
          <p className="copy">
            I’m a BCA graduate from Scott Christian College with a strong
            interest in frontend and full-stack web development. I enjoy
            building responsive interfaces, reusable React components, and
            practical web applications. I’m looking for an opportunity to grow,
            collaborate with a team, and contribute to real products.
          </p>
        </section>
        <section id="skills" className="section wrap">
          <div className="section-top">
            <div>
              <small className="eyebrow">WHAT I WORK WITH</small>
              <h2 className="heading">Technical skills</h2>
              <p className="muted">
                Technologies and tools I use to build web experiences.
              </p>
            </div>
            <button className="button light" onClick={() => setGallery(true)}>
              View certificates ↗
            </button>
          </div>
          <div className="skills">
            {skills.map(([n, I, c]) => (
              <article className="skill" key={n}>
                <I style={{ color: c }} />
                <b>{n}</b>
              </article>
            ))}
          </div>
        </section>

        <section id="work" className="section wrap">
          <small className="eyebrow">SELECTED PROJECTS</small>
          <h2 className="heading">Featured work</h2>

          <div className="projects">
            {projects.map((project) => (
              <a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                className="project project-link"
                key={project.id}
              >
                <small>
                  {project.number} / {project.category}
                </small>

                <h3>{project.title} ↗</h3>

                <p className="muted">{project.subtitle}</p>

                <p>{project.description}</p>

                <div className="tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech} · </span>
                  ))}
                </div>

                <span className="project-visit">{project.linkText} ↗</span>
              </a>
            ))}
          </div>
        </section>
        <section className="section wrap">
          <small className="eyebrow">MY BACKGROUND</small>
          <h2 className="heading">Education</h2>
          <div className="education">
            <div>
              <b>Bachelor of Computer Applications (BCA)</b>
              <p className="muted">Scott Christian College, Nagercoil</p>
            </div>
            <b>2026</b>
          </div>
        </section>
        <section id="contact" className="section wrap">
          <div className="center">
            <small className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</small>
            <h2 className="heading">
              Let's build something
              <br />
              together<span>.</span>
            </h2>
            <p className="muted">
              Open to junior frontend / full-stack roles and freelance
              opportunities.
            </p>
          </div>
          <div className="contact-grid">
            <aside>
              <a href="mailto:your-email@example.com">
                <FaEnvelope /> anie.jerson.25@gmail.com
              </a>
              <a href="tel:+910000000000">
                <FaPhone /> +91 84281 39460
              </a>
              <a
                href="https://github.com/Anie-Jerson05"
                target="_blank"
                rel="noreferrer"
              >
                GitHub <FaArrowUpRightFromSquare />
              </a>
              <a
                href="https://linkedin.com/in/anie-jerson25"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <FaArrowUpRightFromSquare />
              </a>
            </aside>
            <Contact />
          </div>
        </section>
      </main>
      <footer>
        Built with care by Anie Jerson · 2026 <a href="#home">Back to top ↑</a>
      </footer>
      {gallery && (
        <div className="overlay" onClick={() => setGallery(false)}>
          <div className="gallery" onClick={(e) => e.stopPropagation()}>
            <div className="gallery-head">
              <div>
                <small className="eyebrow">MY ACHIEVEMENTS</small>
                <h2>Certificates</h2>
              </div>
              <button onClick={() => setGallery(false)}>✕</button>
            </div>
            <div className="certs">
              {certs.map((c) => (
                <article className="cert" key={c.img}>
                  <button onClick={() => setSelected(c)}>
                    <img src={c.img} alt={c.title} />
                    <span>View full size ↗</span>
                  </button>
                  <h3>{c.title}</h3>
                  <p>{c.company}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      )}
      {selected && (
        <div className="image-view" onClick={() => setSelected(null)}>
          <button onClick={() => setSelected(null)}>✕</button>
          <img src={selected.img} alt={selected.title} />
          <p>
            {selected.title} · {selected.company}
          </p>
        </div>
      )}
    </>
  );
}
