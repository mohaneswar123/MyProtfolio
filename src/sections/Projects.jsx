// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { projects } from "../data/projects";
import { FiGithub, FiExternalLink } from "react-icons/fi";
import "./projects.css";   // <-- ADD THIS

export default function Projects() {
  return (
    <section id="projects" className="projects-section scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="projects-wrapper"
      >
        <h2 className="projects-title">Projects</h2>

        <div className="projects-list">
          {projects.map((p) => (
            <div key={p.slug} className="project-card">
              {/* Thumbnail */}
              <div className="project-thumb">
                <img src={p.image} alt={p.title} />
              </div>

              {/* Text Content */}
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-name">{p.title}</h3>

                  <div className="project-links">
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub Repo"
                    >
                      <FiGithub />
                    </a>

                    <a
                      href={p.external}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Live Link"
                    >
                      <FiExternalLink />
                    </a>
                  </div>
                </div>

                <p className="project-description">{p.description}</p>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
