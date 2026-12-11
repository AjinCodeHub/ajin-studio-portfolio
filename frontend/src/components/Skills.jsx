import { useState } from "react";

export default function Skills({ skills }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", ...skills.map((group) => group.category)];

  const visibleGroups =
    selectedCategory === "All"
      ? skills
      : skills.filter((group) => group.category === selectedCategory);

  const cardTints = ["tint-white", "tint-lavender", "tint-mint", "tint-white", "tint-sunburst", "tint-lavender", "tint-white"];

  return (
    <section id="skills" className="section band-sky">
      <div className="wrap">
        <div className="section-banner" data-reveal>
          <span className="section-kicker sticker-pill sunburst">03 / TECHNICAL STACK</span>
          <h2 className="display-banner">SKILLS</h2>
        </div>

        <div className="skills-filter" data-reveal role="tablist" aria-label="Filter skills">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              className={`filter-tab ${selectedCategory === category ? "active" : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="skills-grid" data-reveal>
          {visibleGroups.map((group, idx) => (
            <article key={group.category} className={`skill-card ${cardTints[idx % cardTints.length]}`}>
              <h3 className="skill-card-title">{group.category}</h3>
              <div className="skill-tags">
                {group.items.map((item) => (
                  <span key={`${group.category}-${item}`} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

