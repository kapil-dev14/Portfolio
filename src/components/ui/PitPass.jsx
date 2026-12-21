import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { hobbies } from "../../data/hobbies";
function PassFace({ index, back, hidden }) {
  const hobby = hobbies[index];
  return (
    <span
      className={`pass-face${back ? " pass-back" : ""}`}
      aria-hidden={hidden}
    >
      <span className="pass-top">
        <span>KAPIL</span>
        <span>PIT PASS</span>
      </span>
      <span className="pass-title">{hobby.title}</span>
      <span className="pass-art" data-topic={hobby.topic} aria-hidden="true" />
      <span className="pass-detail">{hobby.detail}</span>
      <span className="pass-bottom">
        <span>OFF THE CLOCK</span>
        <span>{index + 1}/4</span>
      </span>
    </span>
  );
}
export default function PitPass() {
  const [state, setState] = useState({
    index: 0,
    flipped: false,
    front: 0,
    back: 1,
  });
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);
  const reducedMotion = useReducedMotion();
  useEffect(() => () => clearTimeout(timer.current), []);
  function flip() {
    if (busy) return;
    const index = (state.index + 1) % hobbies.length;
    setState({
      index,
      flipped: !state.flipped,
      front: state.flipped ? index : state.front,
      back: state.flipped ? state.back : index,
    });
    if (!reducedMotion) {
      setBusy(true);
      timer.current = setTimeout(() => setBusy(false), 540);
    }
  }
  return (
    <div className="pass-area">
      <div className="pass-lanyard" aria-hidden="true" />
      <button
        type="button"
        className="pit-pass"
        onClick={flip}
        aria-label="Flip pit pass to next interest"
        aria-describedby="pass-instructions"
      >
        <span className={`pass-turner${state.flipped ? " is-flipped" : ""}`}>
          <PassFace index={state.front} hidden={state.flipped} />
          <PassFace index={state.back} back hidden={!state.flipped} />
        </span>
      </button>
      <p id="pass-instructions" className="hand pass-hint">
        Click to flip my pit pass.
      </p>
      <span className="sr-only" aria-live="polite">
        {hobbies[state.index].title}: {hobbies[state.index].detail}
      </span>
    </div>
  );
}
