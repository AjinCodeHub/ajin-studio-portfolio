import { Briefcase, MapPin } from "lucide-react";

export default function Experience({ experience }) {
  return (
    <section id="experience" className="section band-gray">
      <svg
        className="slush-ribbon section-ribbon"
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-60 180 C 260 20, 620 230, 960 90 C 1180 0, 1340 160, 1500 70"
          stroke="#4da2ff"
          strokeWidth="68"
          strokeLinecap="round"
        />
      </svg>

      <div className="wrap">
        <div className="section-banner" data-reveal>
          <span className="section-kicker sticker-pill mint">02 / EXPERIENCE &amp; INTERNSHIPS</span>
          <h2 className="display-banner">INTERNSHIPS</h2>
        </div>

        <div className="experience-list" data-reveal>
          {experience.map((item) => (
            <article key={item.id} className="experience-card">
              <div className="experience-header">
                <div>
                  <div className="experience-badges">
                    <span className="internship-badge">
                      <Briefcase size={13} />
                      <span>{item.type}</span>
                    </span>
                    {item.current && <span className="current-badge">Current</span>}
                  </div>
                  <h3 className="experience-role">{item.role}</h3>
                  <p className="experience-company">
                    <strong>{item.company}</strong>
                    <span className="experience-dot">·</span>
                    <span className="experience-location">
                      <MapPin size={14} />
                      {item.location}
                    </span>
                  </p>
                </div>

                <span className="experience-period">{item.period}</span>
              </div>

              <ul className="experience-highlights">
                {item.highlights.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

