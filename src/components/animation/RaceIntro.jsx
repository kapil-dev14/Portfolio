import { useEffect, useRef } from "react";
import RaceCar from "./RaceCar";
import { moveAlongPath } from "../../utils/svgPath";

export default function RaceIntro({ phase, onFinish }) {
  const route = useRef(null),
    pencil = useRef(null),
    car = useRef(null);
  const mark = useRef(null),
    skip = useRef(null);
  useEffect(() => {
    if (phase !== "running") return;
    const path = route.current;
    const pencilNode = pencil.current;
    const carNode = car.current;
    const markNode = mark.current;
    path.style.strokeDashoffset = "100";
    pencilNode.style.opacity = "1";
    carNode.style.opacity = "0";
    markNode.style.opacity = "0";
    skip.current?.focus({ preventScroll: true });
    const start = performance.now();
    let frameId;
    function frame(time) {
      const elapsed = time - start;
      const draw = Math.min(1, elapsed / 830);
      path.style.strokeDashoffset = String(100 * (1 - draw));
      moveAlongPath(path, pencilNode, draw);
      if (draw === 1) {
        pencilNode.style.opacity = "0";
        markNode.style.opacity = "1";
        carNode.style.opacity = "1";
        moveAlongPath(
          path,
          carNode,
          Math.min(1, Math.max(0, (elapsed - 830) / 1120)),
        );
      }
      if (elapsed >= 2050) onFinish();
      else frameId = requestAnimationFrame(frame);
    }
    frameId = requestAnimationFrame(frame);
    const fallback = setTimeout(onFinish, 3500);
    function keyboard(event) {
      if (event.key === "Escape") onFinish();
      if (event.key === "Tab") {
        event.preventDefault();
        skip.current?.focus();
      }
    }
    document.addEventListener("keydown", keyboard);
    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(fallback);
      document.removeEventListener("keydown", keyboard);
    };
  }, [phase, onFinish]);

  if (phase === "idle") return null;
  return (
    <div
      className={`loader${phase === "leaving" ? " is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Starting lap"
    >
      <div className="loader-inner">
        <span className="signature">
          kapil<span>.</span>
        </span>
        <div className="loader-track">
          <svg viewBox="0 0 430 260" aria-hidden="true">
            <path
              ref={route}
              className="draw-route"
              d="M83 208 C38 210 27 161 54 135 L125 55 C149 24 200 24 212 57 L224 99 C234 128 267 124 286 85 L303 54 C322 19 371 38 379 71 L397 147 C406 179 383 215 344 215 L83 208 Z"
              pathLength="100"
            />
            <path
              ref={mark}
              className="start-mark"
              d="M110 195 L110 220 M116 195 L116 220"
            />
            <g ref={pencil} id="lap-pencil">
              <path
                d="M-3 -16 L3 -16 3 2 0 9 -3 2 Z"
                fill="#c7a373"
                stroke="#302d28"
                strokeWidth="1"
              />
              <path d="M-3 2 L0 9 3 2" fill="#32302b" />
            </g>
            <RaceCar carRef={car} id="lap-car" />
          </svg>
        </div>
        <p className="hand loader-note">A little lap before we begin.</p>
        <button
          ref={skip}
          className="text-button"
          type="button"
          onClick={onFinish}
        >
          Skip intro
        </button>
      </div>
    </div>
  );
}
