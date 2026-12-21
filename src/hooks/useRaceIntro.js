import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

const STORAGE_KEY = "kapil-lap-seen-v2";
function shouldShowIntro() {
  try {
    return (
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
      !localStorage.getItem(STORAGE_KEY)
    );
  } catch {
    return false;
  }
}

export default function useRaceIntro() {
  const reducedMotion = useReducedMotion();
  const [phase, setPhase] = useState(() =>
    shouldShowIntro() ? "running" : "idle",
  );
  const finish = useCallback(() => {
    setPhase((previous) => (previous === "running" ? "leaving" : previous));
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      /* storage unavailable */
    }
  }, []);
  const replay = useCallback(() => {
    if (reducedMotion) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    setPhase("running");
  }, [reducedMotion]);
  useEffect(() => {
    if (reducedMotion && phase !== "idle") finish();
  }, [reducedMotion, phase, finish]);
  useEffect(() => {
    if (phase !== "leaving") return;
    const timer = setTimeout(() => setPhase("idle"), reducedMotion ? 0 : 450);
    return () => clearTimeout(timer);
  }, [phase, reducedMotion]);
  useEffect(() => {
    if (phase !== "running") return;
    document.body.classList.add("loading-lock");
    return () => document.body.classList.remove("loading-lock");
  }, [phase]);
  return { phase, finish, replay, reducedMotion };
}
