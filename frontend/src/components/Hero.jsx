import { ArrowUpRight, Check, Coins, Download, MapPin, Rocket, Sparkles } from "lucide-react";
import { useTypewriter } from "../hooks/useTypewriter";

export default function Hero({ profile }) {
  const typedRole = useTypewriter(profile.roles, 65, 35, 1450);

  return (
    <section id="top" className="hero band-sky">
      {/* 3D-style Electric Blue tubular ribbon wrapping behind display text */}
      <svg
        className="slush-ribbon hero-ribbon"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M-80 310 C 180 60, 460 390, 740 180 C 980 0, 1220 340, 1520 110"
          stroke="#4da2ff"
          strokeWidth="92"
          strokeLinecap="round"
        />
        <path
          d="M-80 310 C 180 60, 460 390, 740 180 C 980 0, 1220 340, 1520 110"
          stroke="#000000"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="6 14"
          opacity="0.18"
        />
      </svg>

      <div className="wrap hero-inner">
        <div className="hero-stickers" aria-hidden="true">
          <div className="sticker sticker-ember sticker-tl">
            <Rocket size={22} />
            <span>AI &amp; RAG</span>
          </div>
          <div className="sticker sticker-sunburst sticker-tr">
            <Coins size={22} />
            <span>PYTHON</span>
          </div>
          <div className="sticker sticker-mint sticker-bl">
            <Check size={20} />
            <span>DJANGO / DRF</span>
          </div>
          <div className="sticker sticker-violet sticker-br">
            <Sparkles size={20} />
            <span>REACT.JS</span>
          </div>
        </div>

        <div className="hero-center">
          <div className="availability-pill hero-enter">
            <span>{profile.availability}</span>
          </div>

          <h1 className="hero-display hero-enter hero-enter-delay-1">
            {profile.name}
          </h1>

          <div className="hero-role-line hero-enter hero-enter-delay-2" aria-live="polite">
            <span className="role-pill">
              <span className="role-prefix">//</span> {typedRole}
              <span className="type-cursor" aria-hidden="true" />
            </span>
          </div>

          <p className="hero-tagline hero-enter hero-enter-delay-3">
            {profile.headline}
          </p>

          <div className="hero-cta hero-enter hero-enter-delay-3">
            <a href="#projects" className="btn btn-primary">
              <span>Explore Projects</span>
              <ArrowUpRight size={16} />
            </a>
            <a href={profile.resume.download_url} className="btn btn-outline" download>
              <Download size={16} />
              <span>{profile.resume.label}</span>
            </a>
          </div>
        </div>

        <aside className="hero-aside hero-enter hero-enter-delay-2" aria-label="Quick details">
          <div className="aside-row">
            <span className="aside-label">Base</span>
            <span className="aside-value" style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
              <MapPin size={14} />
              {profile.hero_base || profile.location}
            </span>
          </div>
          <div className="aside-row">
            <span className="aside-label">Core Stack</span>
            <span className="aside-value">{profile.core_stack || "Python · Django · React"}</span>
          </div>
          <div className="aside-row">
            <span className="aside-label">AI Focus</span>
            <span className="aside-value">{profile.ai_focus || "RAG · pgvector · LLMs"}</span>
          </div>
          <div className="aside-row">
            <span className="aside-label">Work Mode</span>
            <span className="aside-value">{profile.work_preference}</span>
          </div>
        </aside>
      </div>
    </section>
  );
}
