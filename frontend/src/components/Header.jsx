import { useState } from "react";
import { Download, Github, Linkedin, Plus, X } from "lucide-react";

export default function Header({ profile }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Contact", href: "#contact" },
  ];

  const marqueeText =
    `${profile.availability}  ✦  PYTHON & REACT FULL-STACK  ✦  AI / RAG & LLM SYSTEMS  ✦  BENGALURU, INDIA  ✦  OPEN TO RELOCATION  ✦  `;

  return (
    <>
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-track">
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
          <span>{marqueeText}</span>
        </div>
      </div>

      <header className="site-header">
        <div className="wrap header-inner">
          <a href="#top" className="brand-mark" aria-label="Ajin A J Home">
            <span className="brand-monogram">AJ</span>
          </a>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Primary">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-pill"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={profile.contact.github}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={profile.contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="icon-btn"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a href={profile.resume.download_url} className="btn btn-primary btn-sm" download>
              <Download size={14} />
              <span>Resume</span>
            </a>
            <button
              type="button"
              className="mobile-toggle"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              {menuOpen ? <X size={18} /> : <Plus size={18} />}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
