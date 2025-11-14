// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import "./about.css";

export default function About() {
  return (
    <section id="about" className="about-section">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="about-card"
      >
        <h2 className="about-title">About</h2>

        <div className="about-text">
          <p>
            I’m a full-stack developer focused on building fast, scalable, and  
            reliable web applications.
          </p>

          <p>
            My core stack includes <span className="highlight">React</span> for dynamic
            front-end interfaces and <span className="highlight">Spring Boot</span> with
            <span className="highlight"> SQL</span> on the backend to deliver secure,
            high-performance APIs.
          </p>

          <p>
            I enjoy working across the full development cycle—designing clean UIs,
            architecting robust backend systems, and delivering smooth, end-to-end user
            experiences.
          </p>
        </div>

      </motion.div>
    </section>
  );
}
