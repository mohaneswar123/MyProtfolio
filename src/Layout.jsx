import Sidebar from "./components/Sidebar";
import { useActiveSectionObserver } from "./hooks/useActiveSectionObserver";
import { useCallback } from "react";
import "./layout.css"; // Keep your CSS file

function Layout({ children }) {
  const sectionIds = ["about", "skills", "projects", "contact"];
  const { activeSection } = useActiveSectionObserver(sectionIds);

  const scrollToSection = useCallback((sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <div className="layout-container">

      {/* MOBILE NAVBAR */}
      <header className="mobile-nav bg-[#BF1A1A] border-b border-[#D8D1CA]">
        <span className="font-semibold text-sm text-[#2B2A28] tracking-tight">Mohan</span>
        <nav>
          <ul className="mobile-nav-items">
            {sectionIds.map((section) => (
              <li key={section}>
                <button
                  onClick={() => scrollToSection(section)}
                  className={`mobile-nav-link font-medium ${
                    activeSection === section ? "text-[#BF1A1A]" : "text-[#6A6765]"
                  } transition-colors`}
                >
                  {section}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* SIDEBAR (Desktop Only) */}
      <aside className="sidebar-desktop">
        <Sidebar
          sectionIds={sectionIds}
          activeSection={activeSection}
          scrollToSection={scrollToSection}
        />
      </aside>

      {/* MAIN CONTENT — BACKGROUND CHANGED TO #BF1A1A */}
      <main className="content-area bg-[#BF1A1A]">
        {children}
      </main>
    </div>
  );
}

export { Layout };
export default Layout;
