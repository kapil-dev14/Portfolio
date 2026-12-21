import { motion, useReducedMotion } from "framer-motion";
export default function ProjectSpread({ project, onClose }) {
  const reducedMotion = useReducedMotion();
  if (!project) return <div id="project-spread" hidden />;
  return (
    <motion.div
      id="project-spread"
      className="spread"
      aria-live="polite"
      initial={reducedMotion ? false : { opacity: 0, scaleY: 0.93 }}
      animate={{ opacity: 1, scaleY: 1 }}
      transition={{ duration: reducedMotion ? 0 : 0.3, ease: "easeOut" }}
      style={{ transformOrigin: "top center", animation: "none" }}
    >
      <div className="spread-page left-page">
        <span className="project-kind">{project.kind}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <p>{project.details}</p>
        <span className="hand page-note">{project.note}</span>
      </div>
      <div className="spread-page right-page">
        <button
          type="button"
          className="close-book"
          aria-label="Close open book"
          onClick={onClose}
        >
          Close book <span aria-hidden="true">×</span>
        </button>
        <h4>Under the cover</h4>
        <dl className="project-stack">
          {project.stack.map(([name, value]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="project-links">
          {project.links.map(([label, url]) => (
            <a
              key={url}
              className="ink-link"
              href={url}
              target="_blank"
              rel="noopener"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
