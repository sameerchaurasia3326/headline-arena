import { EXPERIMENT_RESULTS } from "./resultsData";

function formatRate(clicks, visitors) {
  if (!visitors) return "0.0%";
  return `${((clicks / visitors) * 100).toFixed(1)}%`;
}

export default function ResultsPage() {
  const { hypothesis, trafficType, sampleNote, verdict, variants } =
    EXPERIMENT_RESULTS;

  return (
    <div className="page">
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="/">
            <span className="brand-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
              </svg>
            </span>
            <span>StudyFlow</span>
          </a>
          <a className="back-link" href="/">
            Back to landing page
          </a>
        </div>
      </header>

      <main className="results-main">
        <div className="container">
          <div className="results-header">
            <h1>Headline Arena — Experiment Results</h1>
            <p className="hero-sub" style={{ margin: 0, textAlign: "left" }}>
              Flag: <code>hero_headline</code> &middot; Primary metric:{" "}
              <code>cta_click</code>
            </p>
          </div>

          <section className="hypothesis-card">
            <div className="label">Hypothesis</div>
            <p style={{ margin: 0 }}>{hypothesis}</p>
          </section>

          <section className="results-table-wrap">
            <div className="label">Variant Performance</div>
            <table className="results-table">
              <thead>
                <tr>
                  <th>Variant</th>
                  <th>Headline</th>
                  <th>Visitors</th>
                  <th>Clicks</th>
                  <th>Conversion Rate</th>
                  <th>Win Probability</th>
                </tr>
              </thead>
              <tbody>
                {variants.map((v) => (
                  <tr key={v.key}>
                    <td>
                      <strong>{v.key}</strong>
                    </td>
                    <td>{v.headline}</td>
                    <td>{v.visitors}</td>
                    <td>{v.clicks}</td>
                    <td>{formatRate(v.clicks, v.visitors)}</td>
                    <td>{v.winProbability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          <section className="verdict-card">
            <div className="label">Verdict</div>
            <p style={{ margin: "0 0 0.75rem", fontWeight: 600 }}>{verdict}</p>
            <div className="label">Data &amp; Traffic Note</div>
            <p style={{ margin: "0 0 0.35rem" }}>
              <strong>Traffic source:</strong> {trafficType}
            </p>
            <p style={{ margin: 0, color: "var(--muted)" }}>{sampleNote}</p>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          Demo project built for Toggle Wars, powered by Flagsmith
        </div>
      </footer>
    </div>
  );
}
