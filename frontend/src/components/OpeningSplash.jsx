import { useEffect, useState } from "react";

export default function OpeningSplash({ name = "AJIN A J", onComplete }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), 1050);
    const doneTimer = setTimeout(() => onComplete?.(), 1550);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`opening-splash ${exiting ? "is-exiting" : ""}`}
      onClick={() => {
        setExiting(true);
        setTimeout(() => onComplete?.(), 450);
      }}
      aria-hidden="true"
    >
      <svg
        className="splash-ribbon"
        viewBox="0 0 1440 320"
        fill="none"
        preserveAspectRatio="none"
      >
        <path
          d="M-80 220 C 260 20, 620 290, 980 110 C 1200 0, 1360 180, 1520 80"
          stroke="#4da2ff"
          strokeWidth="84"
          strokeLinecap="round"
        />
      </svg>

      <div className="splash-content">
        <div className="splash-stickers">
          <span className="splash-chip splash-chip-1">PYTHON</span>
          <span className="splash-chip splash-chip-2">REACT.JS</span>
          <span className="splash-chip splash-chip-3">AI &amp; RAG</span>
        </div>
        <div className="splash-name">{name}</div>
        <div className="splash-sub">FULL-STACK · AI / ML · PORTFOLIO</div>
      </div>
    </div>
  );
}

