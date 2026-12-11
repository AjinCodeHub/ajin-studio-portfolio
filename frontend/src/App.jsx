import { useCallback, useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminPage from "./components/AdminPage";
import OpeningSplash from "./components/OpeningSplash";
import {
  FALLBACK_EXPERIENCE,
  FALLBACK_PROFILE,
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
} from "./data/fallbackData";
import { useReveal } from "./hooks/useReveal";

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [profile, setProfile] = useState(FALLBACK_PROFILE);
  const [experience, setExperience] = useState(FALLBACK_EXPERIENCE);
  const [skills, setSkills] = useState(FALLBACK_SKILLS);
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);
  const [scrollPct, setScrollPct] = useState(0);
  const [showSplash, setShowSplash] = useState(() => !window.location.pathname.startsWith("/admin"));

  const isAdminRoute = pathname.startsWith("/admin");

  useReveal([isAdminRoute, experience.length, skills.length, projects.length]);

  const navigate = useCallback((to) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, "", to);
      setPathname(to);
      window.scrollTo(0, 0);
    }
  }, []);

  const fetchPortfolioData = useCallback(async () => {
    try {
      const [profileRes, expRes, skillsRes, projectsRes] = await Promise.all([
        fetch("/api/profile/"),
        fetch("/api/experience/"),
        fetch("/api/skills/"),
        fetch("/api/projects/"),
      ]);

      if (profileRes.ok) {
        setProfile(await profileRes.json());
      }
      if (expRes.ok) {
        const data = await expRes.json();
        if (Array.isArray(data.experience)) setExperience(data.experience);
      }
      if (skillsRes.ok) {
        const data = await skillsRes.json();
        if (Array.isArray(data.skills)) setSkills(data.skills);
      }
      if (projectsRes.ok) {
        const data = await projectsRes.json();
        if (Array.isArray(data.projects)) setProjects(data.projects);
      }
    } catch {
      // Fallback data remains active when running frontend standalone
    }
  }, []);

  useEffect(() => {
    fetchPortfolioData();
  }, [fetchPortfolioData]);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);

    let channel;
    if ("BroadcastChannel" in window) {
      channel = new BroadcastChannel("portfolio_updates");
      channel.onmessage = (event) => {
        if (event.data?.type === "updated") {
          fetchPortfolioData();
        }
      };
    }

    const onFocus = () => fetchPortfolioData();
    window.addEventListener("focus", onFocus);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("focus", onFocus);
      channel?.close();
    };
  }, [fetchPortfolioData]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      setScrollPct(total > 0 ? (doc.scrollTop / total) * 100 : 0);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (isAdminRoute) {
    return (
      <AdminPage
        onNavigateHome={() => navigate("/")}
        onContentSaved={(updated) => {
          if (updated.profile) setProfile(updated.profile);
          if (updated.experience) setExperience(updated.experience);
          if (updated.skills) setSkills(updated.skills);
          if (updated.projects) setProjects(updated.projects);
        }}
      />
    );
  }

  return (
    <>
      {showSplash && (
        <OpeningSplash name={profile.name} onComplete={() => setShowSplash(false)} />
      )}
      <div className="scroll-progress" style={{ width: `${scrollPct}%` }} aria-hidden="true" />
      <Header profile={profile} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} />
        <Experience experience={experience} />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact contact={profile.contact} />
      </main>
      <Footer profile={profile} onOpenAdmin={() => navigate("/admin")} />
    </>
  );
}
