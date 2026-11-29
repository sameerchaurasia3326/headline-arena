import { useEffect, useRef, useState } from "react";
import {
  getVariantName,
  initHeadlineFlag,
  resetVisitorAndReload,
  shouldShowDebugBadge,
  trackBounced,
  trackCtaClick,
} from "./flagsmithClient";
import ResultsPage from "./ResultsPage";

const FEATURES = [
  {
    id: "plans",
    title: "Smart daily plans",
    description: "Tasks sized to your day.",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
  {
    id: "countdown",
    title: "Exam countdown",
    description: "See what's due next.",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: "streak",
    title: "Progress tracking",
    description: "Watch your streak grow.",
    icon: (
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];

const SAMPLE_TASKS = [
  { id: 1, title: "Review Calculus notes", duration: "25 min", done: true },
  { id: 2, title: "Biology flashcard deck", duration: "20 min", done: false },
  { id: 3, title: "Draft History essay outline", duration: "35 min", done: false },
];

const SAMPLE_EXAMS = [
  { id: "bio", subject: "Cell Biology", days: 4, focus: "Chapters 4–6 review" },
  { id: "calc", subject: "Calculus II", days: 9, focus: "Integration practice set" },
  { id: "hist", subject: "Modern History", days: 14, focus: "Primary source notes" },
];

const SAMPLE_DAYS = [
  { label: "Mon", done: true },
  { label: "Tue", done: true },
  { label: "Wed", done: true },
  { label: "Thu", done: true },
  { label: "Fri", done: false },
  { label: "Sat", done: false },
  { label: "Sun", done: false },
];

function isResultsRoute() {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname.replace(/\/+$/, "");
  const params = new URLSearchParams(window.location.search);
  return (
    path === "/results" ||
    window.location.hash === "#results" ||
    params.get("page") === "results"
  );
}

function WaitlistAction({ joined, onJoin }) {
  if (joined) {
    return (
      <div className="confirmation" role="status">
        <span aria-hidden="true">&#10003;</span>
        You&apos;re on the list! Thanks for your interest in StudyFlow.
      </div>
    );
  }

  return (
    <button type="button" className="cta-btn" onClick={onJoin}>
      Join the waitlist
    </button>
  );
}

function InteractivePreview({ activeFeature }) {
  const [tasks, setTasks] = useState(SAMPLE_TASKS);
  const [selectedExam, setSelectedExam] = useState(SAMPLE_EXAMS[0].id);
  const [days, setDays] = useState(SAMPLE_DAYS);

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const toggleDay = (index) => {
    setDays((prev) =>
      prev.map((d, i) => (i === index ? { ...d, done: !d.done } : d))
    );
  };

  const completedCount = tasks.filter((t) => t.done).length;
  const progressPct = Math.round((completedCount / tasks.length) * 100);
  const streakCount = days.filter((d) => d.done).length;
  const currentExam =
    SAMPLE_EXAMS.find((e) => e.id === selectedExam) || SAMPLE_EXAMS[0];

  return (
    <div className="preview-panel" aria-live="polite">
      {activeFeature === "plans" && (
        <>
          <div className="preview-header">
            <span className="preview-title">Interactive Preview &middot; Daily Plan</span>
            <span className="preview-hint">
              Click a task ({completedCount}/{tasks.length} complete)
            </span>
          </div>
          <div className="progress-track" aria-hidden="true">
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="task-list">
            {tasks.map((task) => (
              <button
                key={task.id}
                type="button"
                className={`task-item${task.done ? " done" : ""}`}
                onClick={() => toggleTask(task.id)}
              >
                <span className="task-left">
                  <span className="task-check" aria-hidden="true">
                    {task.done ? "✓" : ""}
                  </span>
                  <span>{task.title}</span>
                </span>
                <span className="task-meta">{task.duration}</span>
              </button>
            ))}
          </div>
        </>
      )}

      {activeFeature === "countdown" && (
        <>
          <div className="preview-header">
            <span className="preview-title">Interactive Preview &middot; Exam Countdown</span>
            <span className="preview-hint">Next focus: {currentExam.focus}</span>
          </div>
          <div className="exam-grid">
            {SAMPLE_EXAMS.map((exam) => (
              <button
                key={exam.id}
                type="button"
                className={`exam-pill${selectedExam === exam.id ? " selected" : ""}`}
                onClick={() => setSelectedExam(exam.id)}
              >
                <div className="exam-days">{exam.days}d</div>
                <div className="exam-name">{exam.subject}</div>
              </button>
            ))}
          </div>
        </>
      )}

      {activeFeature === "streak" && (
        <>
          <div className="preview-header">
            <span className="preview-title">Interactive Preview &middot; Study Streak</span>
            <span className="preview-hint">
              Click days to toggle ({streakCount}-day sample streak)
            </span>
          </div>
          <div className="streak-row">
            <div className="streak-days">
              {days.map((day, idx) => (
                <button
                  key={day.label}
                  type="button"
                  className={`day-pill${day.done ? " completed" : ""}`}
                  onClick={() => toggleDay(idx)}
                >
                  {day.label}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function App() {
  const [headline, setHeadline] = useState(null);
  const [flagSource, setFlagSource] = useState("flagsmith");
  const [joined, setJoined] = useState(false);
  const [activeFeature, setActiveFeature] = useState("plans");
  const joinedRef = useRef(false);
  const mountedAtRef = useRef(Date.now());
  const showDebug = shouldShowDebugBadge();

  useEffect(() => {
    if (isResultsRoute()) return;

    let active = true;
    mountedAtRef.current = Date.now();

    initHeadlineFlag().then((result) => {
      if (active) {
        setHeadline(result.headline);
        setFlagSource(result.source);
      }
    });

    const handlePageHide = () => {
      const elapsedMs = Date.now() - mountedAtRef.current;
      if (!joinedRef.current && elapsedMs < 5000) {
        trackBounced();
      }
    };

    window.addEventListener("pagehide", handlePageHide);
    return () => {
      active = false;
      window.removeEventListener("pagehide", handlePageHide);
    };
  }, []);

  if (isResultsRoute()) {
    return <ResultsPage />;
  }

  const handleCtaClick = () => {
    if (joinedRef.current) return;
    joinedRef.current = true;
    setJoined(true);
    trackCtaClick();
  };

  if (!headline) return null;

  const variantName = getVariantName(headline);

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="/">
            <span className="brand-icon" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </span>
            <span>StudyFlow</span>
          </a>

          {showDebug && (
            <button
              type="button"
              className="debug-badge"
              onClick={resetVisitorAndReload}
              title="Click to simulate a new visitor"
            >
              Variant: {variantName}
              {flagSource === "fallback" ? " (fallback)" : ""} &middot; New visitor
            </button>
          )}
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container">
            <h1>{headline}</h1>
            <p className="hero-sub">
              A simple study planner that adapts to your schedule.
            </p>
            <WaitlistAction joined={joined} onJoin={handleCtaClick} />
          </div>
        </section>

        <section className="features" aria-label="Features">
          <div className="container">
            <div className="features-grid">
              {FEATURES.map((feature) => (
                <button
                  key={feature.id}
                  type="button"
                  className={`feature-card${
                    activeFeature === feature.id ? " active" : ""
                  }`}
                  onClick={() => setActiveFeature(feature.id)}
                >
                  <div className="feature-icon" aria-hidden="true">
                    {feature.icon}
                  </div>
                  <h2>{feature.title}</h2>
                  <p>{feature.description}</p>
                </button>
              ))}
            </div>

            <InteractivePreview activeFeature={activeFeature} />
          </div>
        </section>

        <section className="bottom-cta">
          <div className="container">
            <div className="bottom-cta-box">
              <h2>Ready to start?</h2>
              <WaitlistAction joined={joined} onJoin={handleCtaClick} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          Demo project built for Toggle Wars, powered by Flagsmith
        </div>
      </footer>
    </div>
  );
}
