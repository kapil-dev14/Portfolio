import { useEffect, useState } from "react";
import { chapters } from "../data/navigation";
import { moveAlongPath, pointOnPath } from "../utils/svgPath";

export default function useScrollTrack({
  pathRef,
  carRef,
  mobileRef,
  siteRef,
}) {
  const [active, setActive] = useState(0);
  const [stops, setStops] = useState([]);
  useEffect(() => {
    const path = pathRef.current,
      car = carRef.current,
      mobile = mobileRef.current;
    const sectionNodes = chapters.map(({ id }) => document.getElementById(id));
    if (!path || !car || !mobile || sectionNodes.some((node) => !node)) return;
    setStops(
      chapters.map(({ progress }) => {
        const { x, y } = pointOnPath(path, progress);
        return { "--x": (x / 94) * 100 + "%", "--y": (y / 420) * 100 + "%" };
      }),
    );
    let frame = null;
    function update() {
      frame = null;
      const offset = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const positions = sectionNodes.map((section, i) =>
        i === 0
          ? 0
          : Math.min(
              maxScroll,
              Math.max(0, section.getBoundingClientRect().top + offset - 45),
            ),
      );
      positions[positions.length - 1] = maxScroll;
      let index = 0;
      for (let i = 1; i < positions.length; i++)
        if (offset >= positions[i] - 4) index = i;
      let progress = chapters[index].progress;
      if (index < positions.length - 1) {
        const fraction = Math.max(
          0,
          Math.min(
            1,
            (offset - positions[index]) /
              Math.max(1, positions[index + 1] - positions[index]),
          ),
        );
        progress += fraction * (chapters[index + 1].progress - progress);
      }
      moveAlongPath(path, car, progress);
      const overall = Math.max(0, Math.min(1, offset / maxScroll));
      mobile.style.left = `calc(${overall * 100}% - ${overall * 19}px)`;
      setActive(index);
    }
    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    if (siteRef.current) observer.observe(siteRef.current);
    schedule();
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [pathRef, carRef, mobileRef, siteRef]);
  return { active, stops };
}
