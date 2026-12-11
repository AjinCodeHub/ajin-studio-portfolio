import { Download, FileText } from "lucide-react";

export default function About({ profile }) {
  return (
    <section id="about" className="section band-white">
      <div className="wrap">
        <div className="section-banner" data-reveal>
          <span className="section-kicker sticker-pill lavender">01 / ABOUT ME</span>
          <h2 className="display-banner">BUILDER</h2>
        </div>

        <div className="about-grid">
          <div className="about-copy-card" data-reveal>
            <p className="about-bio">{profile.bio}</p>

            <div className="about-roles-list" aria-label="Preferred roles">
              {profile.preferred_roles.map((role, idx) => (
                <span
                  key={role}
                  className={`role-chip ${idx % 2 === 0 ? "chip-lavender" : "chip-sky"}`}
                >
                  {role}
                </span>
              ))}
            </div>

            {/* Slush-style split download card in Voltage Violet (#5c4ade) */}
            <a href={profile.resume.download_url} className="download-card" download>
              <div className="download-card-icon">
                <FileText size={28} />
              </div>
              <div className="download-card-body">
                <span className="download-card-label">DOWNLOAD RESUME</span>
                <span className="download-card-sub">
                  {profile.resume?.filename || "Ajin_AJ_Python_Django_Developer(2).pdf"}
                </span>
              </div>
              <Download size={18} style={{ marginRight: "1rem", color: "#ffffff" }} />
            </a>
          </div>

          <aside className="about-card" data-reveal>
            <h3>Availability &amp; Details</h3>
            <ul className="meta-list">
              <li>
                <span>Location</span>
                <strong>{profile.location}</strong>
              </li>
              <li>
                <span>Status</span>
                <strong>{profile.availability}</strong>
              </li>
              <li>
                <span>Work Preference</span>
                <strong>{profile.work_preference}</strong>
              </li>
              <li>
                <span>Open to Relocation</span>
                <strong>{profile.open_to_relocation ? "Yes" : "No"}</strong>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
