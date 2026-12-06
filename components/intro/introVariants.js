export const INTRO_STATE_EVENT = "utsav-intro-state";
export const INTRO_REPLAY_EVENT = "utsav-replay-intro";

export const INTRO_EASE = [0.22, 1, 0.36, 1];

/**
 * Shared staged entrance timings (~1.8s full sequence).
 */
export const INTRO_TIMINGS = {
  background: 0.04,
  portal: 0.18,
  portrait: 0.42,
  eyebrow: 0.56,
  heading: 0.68,
  identity: 1.02,
  cta: 1.26,
  footer: 1.4,
};

/**
 * In-memory flag so the intro plays on every initial load or hard refresh,
 * while staying dismissed during client-side route navigation.
 */
let introSeenInMemory = false;

export function hasSeenIntro() {
  return introSeenInMemory;
}

export function triggerIntroReplay() {
  introSeenInMemory = false;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(INTRO_REPLAY_EVENT));
  }
}

export function markIntroSeen() {
  introSeenInMemory = true;
  if (typeof window !== "undefined") {
    document.documentElement.removeAttribute("data-intro-active");
    window.dispatchEvent(new Event(INTRO_STATE_EVENT));
  }
}
