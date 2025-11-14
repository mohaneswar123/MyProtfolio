// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { skillCategories } from "../data/skills";
import "./skills.css"; // <-- ADD THIS

export default function Skills() {
  return (
    <section id="skills" className="skills-section scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="skills-wrapper"
      >
        <h2 className="skills-title">Skills</h2>

        <div className="skills-category-list">
          {skillCategories.map(({ category, skills }) => (
            <div key={category} className="skills-card">
              <h3 className="skills-card-title">{category}</h3>

              <div className="skills-chip-group">
                {skills.map((s) => (
                  <span key={s} className="skill-chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
