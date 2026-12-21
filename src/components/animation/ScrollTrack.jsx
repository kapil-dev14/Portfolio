import { useRef } from "react";
import { chapters } from "../../data/navigation";
import useScrollTrack from "../../hooks/useScrollTrack";
import RaceCar from "./RaceCar";
export default function ScrollTrack({ siteRef }) {
  const pathRef = useRef(null),
    carRef = useRef(null),
    mobileRef = useRef(null);
  const { active, stops } = useScrollTrack({
    pathRef,
    carRef,
    mobileRef,
    siteRef,
  });
  return (
    <>
      <nav className="route-guide" aria-label="Chapters along the track">
        <svg className="guide-drawing" viewBox="0 0 94 420" aria-hidden="true">
          <path
            ref={pathRef}
            d="M27 17 C72 31 78 62 47 96 S12 141 39 176 S80 236 47 265 S17 308 38 345 S76 389 39 405"
            fill="none"
            stroke="#77756b"
            strokeWidth="1.5"
            strokeDasharray="4 5"
          />
          <RaceCar carRef={carRef} />
        </svg>
        {chapters.map((chapter, i) => (
          <a
            key={chapter.id}
            className="route-stop"
            style={stops[i]}
            href={`#${chapter.id}`}
            aria-label={chapter.ariaLabel}
            aria-current={active === i ? "true" : undefined}
          >
            <span>{chapter.label}</span>
          </a>
        ))}
      </nav>
      <div className="mobile-progress" aria-hidden="true">
        <span id="mobile-car" ref={mobileRef}>
          <i />
        </span>
      </div>
    </>
  );
}
