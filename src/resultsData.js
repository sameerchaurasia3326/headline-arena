// Manual snapshot copied from the Flagsmith Experimentation dashboard.
// Never put an Admin or Organisation API key in browser code.
export const EXPERIMENT_RESULTS = {
  hypothesis:
    "A benefit-led headline will increase waitlist button clicks by at least 15% compared with the plain feature-led headline.",
  trafficType: "Pending live + clearly labelled simulated traffic",
  sampleNote:
    "Waiting for sufficient experiment data in Flagsmith (at least ~50 visitors and 5 conversions before drawing conclusions). Update src/resultsData.js with numbers from the Flagsmith dashboard.",
  verdict:
    "Experiment configured — collecting data in Flagsmith. No winner declared yet.",
  variants: [
    {
      key: "control",
      headline: "Plan your studies with AI",
      visitors: 0,
      clicks: 0,
      winProbability: "—",
    },
    {
      key: "benefit",
      headline: "Study 2x faster with less stress",
      visitors: 0,
      clicks: 0,
      winProbability: "—",
    },
    {
      key: "urgency",
      headline: "Stop wasting time. Start your plan today",
      visitors: 0,
      clicks: 0,
      winProbability: "—",
    },
  ],
};
