export default function Footer({ profile, onOpenAdmin }) {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <span className="footer-copy">
          © {year} {profile.name} · PYTHON, DJANGO &amp; REACT
        </span>

        <div className="footer-links">
          <a href={profile.contact.github} target="_blank" rel="noreferrer" className="footer-pill">
            GitHub
          </a>
          <a href={profile.contact.linkedin} target="_blank" rel="noreferrer" className="footer-pill">
            LinkedIn
          </a>
          <a href={`mailto:${profile.contact.email}`} className="footer-pill">
            Email
          </a>
          <a href={profile.resume.download_url} download className="footer-pill">
            Resume
          </a>
          <a
            href="/admin"
            className="footer-pill"
            onClick={(e) => {
              if (onOpenAdmin) {
                e.preventDefault();
                onOpenAdmin();
              }
            }}
          >
            Admin
          </a>
          <a href="#top" className="footer-pill">
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

