import { useEffect, useState } from "react";
import {
  ArrowLeft,
  Check,
  Lock,
  LogOut,
  Plus,
  Save,
  Trash2,
  Upload,
} from "lucide-react";

const TABS = [
  { id: "profile", label: "Profile & Resume" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "messages", label: "Inbox" },
];

export default function AdminPage({ onNavigateHome, onContentSaved }) {
  const [passcode, setPasscode] = useState(
    () => sessionStorage.getItem("portfolio_admin_passcode") || ""
  );
  const [loginInput, setLoginInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const [activeTab, setActiveTab] = useState("profile");
  const [profile, setProfile] = useState(null);
  const [experience, setExperience] = useState([]);
  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState({ type: "", text: "" });
  const [resumeUploading, setResumeUploading] = useState(false);

  const showToast = (type, text) => {
    setToast({ type, text });
    setTimeout(() => setToast({ type: "", text: "" }), 3500);
  };

  const loadAdminContent = async (code) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/content/", {
        headers: { "X-Admin-Passcode": code },
      });
      if (res.status === 401) {
        sessionStorage.removeItem("portfolio_admin_passcode");
        setPasscode("");
        return;
      }
      if (!res.ok) throw new Error("Failed to load content");
      const data = await res.json();
      setProfile(data.profile);
      setExperience(data.experience || []);
      setSkills(data.skills || []);
      setProjects(data.projects || []);
      setMessages(data.messages || []);
    } catch {
      showToast("error", "Could not connect to backend API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (passcode) {
      loadAdminContent(passcode);
    }
  }, [passcode]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode: loginInput }),
      });
      if (!res.ok) {
        setLoginError("Incorrect passcode. Try again.");
        return;
      }
      sessionStorage.setItem("portfolio_admin_passcode", loginInput);
      setPasscode(loginInput);
      setLoginInput("");
    } catch {
      setLoginError("Backend server is unreachable.");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem("portfolio_admin_passcode");
    setPasscode("");
    setProfile(null);
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/content/", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "X-Admin-Passcode": passcode,
        },
        body: JSON.stringify({ profile, experience, skills, projects }),
      });
      if (!res.ok) throw new Error("Save failed");
      const updated = await res.json();
      onContentSaved?.(updated);
      if ("BroadcastChannel" in window) {
        const channel = new BroadcastChannel("portfolio_updates");
        channel.postMessage({ type: "updated" });
        channel.close();
      }
      showToast("success", "Saved! Live portfolio updated immediately.");
    } catch {
      showToast("error", "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  const MAX_RESUME_SIZE_MB = 5;
  const MAX_RESUME_SIZE_BYTES = MAX_RESUME_SIZE_MB * 1024 * 1024;

  const handleResumeUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".pdf")) {
      showToast("error", "Only .pdf files are supported.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_RESUME_SIZE_BYTES) {
      showToast("error", `File too large. Maximum allowed size is ${MAX_RESUME_SIZE_MB} MB.`);
      e.target.value = "";
      return;
    }

    setResumeUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/resume/", {
        method: "POST",
        headers: { "X-Admin-Passcode": passcode },
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        showToast("error", data.message || "Resume upload failed.");
        return;
      }

      const updatedProfile = {
        ...profile,
        resume: { ...(profile.resume || {}), filename: data.filename },
      };
      setProfile(updatedProfile);
      onContentSaved?.({ profile: updatedProfile });
      if ("BroadcastChannel" in window) {
        const channel = new BroadcastChannel("portfolio_updates");
        channel.postMessage({ type: "updated" });
        channel.close();
      }
      showToast("success", `Resume updated to "${data.filename}".`);
    } catch {
      showToast("error", "Unable to upload resume PDF.");
    } finally {
      setResumeUploading(false);
      e.target.value = "";
    }
  };

  const handleDeleteMessage = async (id) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}/`, {
        method: "DELETE",
        headers: { "X-Admin-Passcode": passcode },
      });
      if (res.ok) {
        setMessages((prev) => prev.filter((m) => m.id !== id));
        showToast("success", "Message deleted.");
      }
    } catch {
      showToast("error", "Could not delete message.");
    }
  };

  if (!passcode) {
    return (
      <div className="admin-login-page">
        <div className="admin-login-card">
          <div className="admin-login-icon">
            <Lock size={22} />
          </div>
          <h1>Portfolio Admin</h1>
          <p>Sign in to edit your bio, internships, skills, projects, and resume without code.</p>

          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="field">
              <label htmlFor="admin-passcode">Admin Passcode</label>
              <input
                id="admin-passcode"
                type="password"
                required
                placeholder="Enter admin passcode"
                value={loginInput}
                onChange={(e) => setLoginInput(e.target.value)}
              />
            </div>

            {loginError && <div className="form-feedback error">{loginError}</div>}

            <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>
              Unlock Admin Editor
            </button>
          </form>

          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ marginTop: "1rem", width: "100%" }}
            onClick={onNavigateHome}
          >
            <ArrowLeft size={15} />
            <span>Back to Portfolio</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div className="wrap admin-topbar-inner">
          <div className="admin-topbar-left">
            <button type="button" className="btn btn-outline btn-sm" onClick={onNavigateHome}>
              <ArrowLeft size={15} />
              <span>View Live Portfolio</span>
            </button>
            <span className="admin-title">Portfolio Studio · No-Code Editor</span>
          </div>

          <div className="admin-topbar-right">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={handleSaveAll}
              disabled={saving || !profile}
            >
              {saving ? <Save size={15} /> : <Check size={15} />}
              <span>{saving ? "Saving..." : "Save & Publish"}</span>
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleLogout}>
              <LogOut size={15} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="wrap admin-main">
        {toast.text && (
          <div className={`form-feedback ${toast.type} admin-toast`} role="status">
            {toast.text}
          </div>
        )}

        <div className="admin-tabs" role="tablist">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`filter-tab ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
              {tab.id === "messages" && messages.length > 0 ? ` (${messages.length})` : ""}
            </button>
          ))}
        </div>

        {loading || !profile ? (
          <div className="admin-card">Loading portfolio data...</div>
        ) : (
          <>
            {activeTab === "profile" && (
              <div className="admin-card">
                <h2>Profile, Bio &amp; Resume</h2>
                <div className="admin-form-grid">
                  <div className="field">
                    <label>Full Name</label>
                    <input
                      value={profile.name || ""}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Location</label>
                    <input
                      value={profile.location || ""}
                      onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Availability Badge</label>
                    <input
                      value={profile.availability || ""}
                      onChange={(e) => setProfile({ ...profile, availability: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Work Preference (Hero Work Mode)</label>
                    <input
                      value={profile.work_preference || ""}
                      onChange={(e) =>
                        setProfile({ ...profile, work_preference: e.target.value })
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Hero Card — Base</label>
                    <input
                      placeholder="Bengaluru, India"
                      value={profile.hero_base ?? "Bengaluru, India"}
                      onChange={(e) => setProfile({ ...profile, hero_base: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Hero Card — Core Stack</label>
                    <input
                      placeholder="Python · Django · React"
                      value={profile.core_stack ?? "Python · Django · React"}
                      onChange={(e) => setProfile({ ...profile, core_stack: e.target.value })}
                    />
                  </div>
                  <div className="field">
                    <label>Hero Card — AI Focus</label>
                    <input
                      placeholder="RAG · pgvector · LLMs"
                      value={profile.ai_focus ?? "RAG · pgvector · LLMs"}
                      onChange={(e) => setProfile({ ...profile, ai_focus: e.target.value })}
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Hero Headline</label>
                  <input
                    value={profile.headline || ""}
                    onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                  />
                </div>

                <div className="field">
                  <label>About Bio</label>
                  <textarea
                    rows="4"
                    value={profile.bio || ""}
                    onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                  />
                </div>

                <div className="admin-form-grid">
                  <div className="field">
                    <label>Hero Typing Roles (comma-separated)</label>
                    <input
                      value={(profile.roles || []).join(", ")}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          roles: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Preferred Roles (comma-separated)</label>
                    <input
                      value={(profile.preferred_roles || []).join(", ")}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          preferred_roles: e.target.value
                            .split(",")
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                    />
                  </div>
                </div>

                <div className="admin-form-grid">
                  <div className="field">
                    <label>Email</label>
                    <input
                      value={profile.contact?.email || ""}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          contact: { ...profile.contact, email: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="field">
                    <label>LinkedIn URL</label>
                    <input
                      value={profile.contact?.linkedin || ""}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          contact: { ...profile.contact, linkedin: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="field">
                    <label>GitHub URL</label>
                    <input
                      value={profile.contact?.github || ""}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          contact: { ...profile.contact, github: e.target.value },
                        })
                      }
                    />
                  </div>
                  <div className="field">
                    <label>Open to Relocation</label>
                    <select
                      className="admin-select"
                      value={profile.open_to_relocation ? "yes" : "no"}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          open_to_relocation: e.target.value === "yes",
                        })
                      }
                    >
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                </div>

                <div className="admin-resume-box">
                  <div>
                    <strong>Resume PDF</strong>
                    <p>
                      Current file:{" "}
                      <code>{profile.resume?.filename || "Ajin_AJ_Python_Django_Developer(2).pdf"}</code>
                      {" · "}Max size: {MAX_RESUME_SIZE_MB} MB (.pdf only)
                    </p>
                  </div>
                  <label className="btn btn-outline btn-sm" style={{ cursor: "pointer" }}>
                    <Upload size={15} />
                    <span>{resumeUploading ? "Uploading..." : "Upload New PDF"}</span>
                    <input
                      type="file"
                      accept=".pdf,application/pdf"
                      hidden
                      onChange={handleResumeUpload}
                      disabled={resumeUploading}
                    />
                  </label>
                </div>
              </div>
            )}

            {activeTab === "experience" && (
              <div className="admin-stack">
                <div className="admin-section-bar">
                  <h2>Experience &amp; Internships</h2>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      setExperience([
                        {
                          id: `exp-${Date.now()}`,
                          role: "New Role Title",
                          type: "Internship",
                          company: "Company Name",
                          location: "City, State",
                          period: "Month Year – Present",
                          current: true,
                          highlights: ["Describe your key contribution here."],
                        },
                        ...experience,
                      ])
                    }
                  >
                    <Plus size={15} />
                    <span>Add Experience</span>
                  </button>
                </div>

                {experience.map((item, idx) => (
                  <div key={item.id || idx} className="admin-card">
                    <div className="admin-card-head">
                      <strong>{item.role || "Untitled Role"}</strong>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label="Delete experience"
                        onClick={() =>
                          setExperience(experience.filter((_, i) => i !== idx))
                        }
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="admin-form-grid">
                      <div className="field">
                        <label>Role Title</label>
                        <input
                          value={item.role}
                          onChange={(e) => {
                            const next = [...experience];
                            next[idx] = { ...item, role: e.target.value };
                            setExperience(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Type (e.g. Internship, Full-time)</label>
                        <input
                          value={item.type}
                          onChange={(e) => {
                            const next = [...experience];
                            next[idx] = { ...item, type: e.target.value };
                            setExperience(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Company</label>
                        <input
                          value={item.company}
                          onChange={(e) => {
                            const next = [...experience];
                            next[idx] = { ...item, company: e.target.value };
                            setExperience(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Location</label>
                        <input
                          value={item.location}
                          onChange={(e) => {
                            const next = [...experience];
                            next[idx] = { ...item, location: e.target.value };
                            setExperience(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Period</label>
                        <input
                          value={item.period}
                          onChange={(e) => {
                            const next = [...experience];
                            next[idx] = { ...item, period: e.target.value };
                            setExperience(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Current Role?</label>
                        <select
                          className="admin-select"
                          value={item.current ? "yes" : "no"}
                          onChange={(e) => {
                            const next = [...experience];
                            next[idx] = { ...item, current: e.target.value === "yes" };
                            setExperience(next);
                          }}
                        >
                          <option value="yes">Yes (Current)</option>
                          <option value="no">No (Completed)</option>
                        </select>
                      </div>
                    </div>

                    <div className="field">
                      <label>Highlights (one bullet per line)</label>
                      <textarea
                        rows="4"
                        value={(item.highlights || []).join("\n")}
                        onChange={(e) => {
                          const next = [...experience];
                          next[idx] = {
                            ...item,
                            highlights: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setExperience(next);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "skills" && (
              <div className="admin-stack">
                <div className="admin-section-bar">
                  <h2>Skills Categories</h2>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      setSkills([...skills, { category: "New Category", items: ["Skill 1"] }])
                    }
                  >
                    <Plus size={15} />
                    <span>Add Category</span>
                  </button>
                </div>

                {skills.map((group, idx) => (
                  <div key={idx} className="admin-card">
                    <div className="admin-card-head">
                      <strong>{group.category}</strong>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label="Delete category"
                        onClick={() => setSkills(skills.filter((_, i) => i !== idx))}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="admin-form-grid">
                      <div className="field">
                        <label>Category Name</label>
                        <input
                          value={group.category}
                          onChange={(e) => {
                            const next = [...skills];
                            next[idx] = { ...group, category: e.target.value };
                            setSkills(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Skills (comma-separated)</label>
                        <input
                          value={(group.items || []).join(", ")}
                          onChange={(e) => {
                            const next = [...skills];
                            next[idx] = {
                              ...group,
                              items: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            setSkills(next);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "projects" && (
              <div className="admin-stack">
                <div className="admin-section-bar">
                  <h2>Projects</h2>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() =>
                      setProjects([
                        {
                          id: `proj-${Date.now()}`,
                          title: "New Project",
                          category: "Full-Stack Web",
                          featured: false,
                          summary: "Short description of the project.",
                          highlights: ["Key engineering achievement."],
                          tech_stack: ["Python", "React.js"],
                          github_url: "https://github.com/AjinCodeHub",
                        },
                        ...projects,
                      ])
                    }
                  >
                    <Plus size={15} />
                    <span>Add Project</span>
                  </button>
                </div>

                {projects.map((proj, idx) => (
                  <div key={proj.id || idx} className="admin-card">
                    <div className="admin-card-head">
                      <strong>{proj.title || "Untitled Project"}</strong>
                      <button
                        type="button"
                        className="icon-btn"
                        aria-label="Delete project"
                        onClick={() => setProjects(projects.filter((_, i) => i !== idx))}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="admin-form-grid">
                      <div className="field">
                        <label>Project Title</label>
                        <input
                          value={proj.title}
                          onChange={(e) => {
                            const next = [...projects];
                            next[idx] = { ...proj, title: e.target.value };
                            setProjects(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Category</label>
                        <input
                          value={proj.category}
                          onChange={(e) => {
                            const next = [...projects];
                            next[idx] = { ...proj, category: e.target.value };
                            setProjects(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>GitHub URL</label>
                        <input
                          value={proj.github_url}
                          onChange={(e) => {
                            const next = [...projects];
                            next[idx] = { ...proj, github_url: e.target.value };
                            setProjects(next);
                          }}
                        />
                      </div>
                      <div className="field">
                        <label>Flagship Project?</label>
                        <select
                          className="admin-select"
                          value={proj.featured ? "yes" : "no"}
                          onChange={(e) => {
                            const next = [...projects];
                            next[idx] = { ...proj, featured: e.target.value === "yes" };
                            setProjects(next);
                          }}
                        >
                          <option value="yes">Yes (Flagship)</option>
                          <option value="no">No</option>
                        </select>
                      </div>
                    </div>

                    <div className="field">
                      <label>Summary</label>
                      <textarea
                        rows="2"
                        value={proj.summary}
                        onChange={(e) => {
                          const next = [...projects];
                          next[idx] = { ...proj, summary: e.target.value };
                          setProjects(next);
                        }}
                      />
                    </div>

                    <div className="field">
                      <label>Tech Stack (comma-separated)</label>
                      <input
                        value={(proj.tech_stack || []).join(", ")}
                        onChange={(e) => {
                          const next = [...projects];
                          next[idx] = {
                            ...proj,
                            tech_stack: e.target.value
                              .split(",")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setProjects(next);
                        }}
                      />
                    </div>

                    <div className="field">
                      <label>Highlights (one bullet per line)</label>
                      <textarea
                        rows="3"
                        value={(proj.highlights || []).join("\n")}
                        onChange={(e) => {
                          const next = [...projects];
                          next[idx] = {
                            ...proj,
                            highlights: e.target.value
                              .split("\n")
                              .map((s) => s.trim())
                              .filter(Boolean),
                          };
                          setProjects(next);
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "messages" && (
              <div className="admin-stack">
                <h2>Contact Inbox</h2>
                {messages.length === 0 ? (
                  <div className="admin-card">No contact messages yet.</div>
                ) : (
                  messages.map((msg) => (
                    <div key={msg.id} className="admin-card">
                      <div className="admin-card-head">
                        <div>
                          <strong>{msg.name}</strong> ·{" "}
                          <span style={{ color: "var(--ink-muted)" }}>{msg.email}</span>
                        </div>
                        <button
                          type="button"
                          className="icon-btn"
                          aria-label="Delete message"
                          onClick={() => handleDeleteMessage(msg.id)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {msg.subject && (
                        <p style={{ margin: "0.25rem 0", fontWeight: 600 }}>{msg.subject}</p>
                      )}
                      <p style={{ margin: "0.4rem 0 0", color: "var(--ink-muted)" }}>
                        {msg.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

