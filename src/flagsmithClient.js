import flagsmith from "@flagsmith/flagsmith";

export const FLAG_KEY = "hero_headline";
export const FALLBACK_HEADLINE = "Plan your studies with AI";

const VARIANT_BY_HEADLINE = {
  "Plan your studies with AI": "control",
  "Study 2x faster with less stress": "benefit",
  "Stop wasting time. Start your plan today": "urgency",
};

export function getVariantName(headline) {
  return VARIANT_BY_HEADLINE[headline] || "custom";
}

export function getVisitorId() {
  try {
    let id = localStorage.getItem("visitor_id");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("visitor_id", id);
    }
    return id;
  } catch {
    return crypto.randomUUID();
  }
}

export function resetVisitorAndReload() {
  try {
    localStorage.setItem("visitor_id", crypto.randomUUID());
  } catch {
    // Ignore storage errors
  }
  window.location.reload();
}

export function shouldShowDebugBadge() {
  try {
    const params = new URLSearchParams(window.location.search);
    const debugParam = params.get("debug");
    if (debugParam === "1" || debugParam === "true") return true;
    if (debugParam === "0" || debugParam === "false") return false;
  } catch {
    // Ignore URL parsing issues
  }
  return import.meta.env.VITE_SHOW_DEBUG_BADGE === "true";
}

export async function initHeadlineFlag() {
  const environmentID = import.meta.env.VITE_FLAGSMITH_ENV_ID;
  if (!environmentID) {
    return { headline: FALLBACK_HEADLINE, source: "fallback" };
  }

  const identity = getVisitorId();

  try {
    await Promise.race([
      flagsmith.init({
        environmentID,
        identity,
        enableEvents: true,
      }),
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Flagsmith init timeout")), 2500)
      ),
    ]);

    // getExperimentFlag evaluates the flag and records a $flag_exposure event
    // when the identity is enrolled in the flag's experiment.
    const experimentFlag = flagsmith.getExperimentFlag(FLAG_KEY);
    const value =
      experimentFlag?.value ?? flagsmith.getValue(FLAG_KEY) ?? FALLBACK_HEADLINE;

    return {
      headline: String(value),
      source: "flagsmith",
    };
  } catch {
    return { headline: FALLBACK_HEADLINE, source: "fallback" };
  }
}

export async function trackCtaClick() {
  if (!flagsmith.eventsEnabled) return;
  flagsmith.trackEvent("cta_click");
  await flagsmith.flushEvents();
}

export function trackBounced() {
  if (!flagsmith.eventsEnabled) return;
  flagsmith.trackEvent("bounced");
  flagsmith.flushEvents();
}
