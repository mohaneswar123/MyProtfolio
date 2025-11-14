import "./sidebar.css";
import { FiGithub, FiLinkedin, FiInstagram } from "react-icons/fi";
import { FaCodepen } from "react-icons/fa";
import { SiGoodreads } from "react-icons/si";
import profileImage from "../assets/image1.png";

export default function Sidebar({ sectionIds, activeSection, scrollToSection }) {
  return (
    <aside className="aurora-sidebar">

      <div className="aurora-accent-bar" />

      {/* TOP FIXED PART */}
      <div className="aurora-top">
        <div className="profile-photo-wrapper">
          <div className="profile-photo">
            <img src={profileImage} alt="Profile" />
          </div>
        </div>

        <h1 className="aurora-name">Venkata Mohan Eswar</h1>
        <h2 className="aurora-role">Full Stack Developer</h2>

        <p className="aurora-tagline">
          I craft accessible, high-precision digital interfaces with modern web technologies.
        </p>
      </div>

      {/* MIDDLE — SCROLLABLE NAV */}
      <nav className="aurora-middle">
        {sectionIds.map((section) => (
          <button
            key={section}
            onClick={() => scrollToSection(section)}
            className={`nav-dot-item ${activeSection === section ? "active" : ""}`}
          >
            <span className="dot" />
            <span className="nav-text">{section}</span>
          </button>
        ))}
      </nav>

      {/* BOTTOM FIXED ICONS */}
      <div className="aurora-bottom">
        <a href="https://github.com/mohaneswar123" target="_blank" rel="noopener noreferrer">
          <FiGithub />
        </a>

        <a href="https://www.linkedin.com/in/pvmohan-eswar04" target="_blank" rel="noopener noreferrer">
          <FiLinkedin />
        </a>
      </div>


    </aside>
  );
}
