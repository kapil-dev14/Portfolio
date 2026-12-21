import { Fragment } from "react";
export default function ProjectBook({
  project,
  expanded,
  onSelect,
  buttonRef,
}) {
  return (
    <button
      ref={buttonRef}
      className={`shelf-book ${project.coverClass}`}
      aria-expanded={expanded}
      aria-controls="project-spread"
      type="button"
      onClick={onSelect}
    >
      <span className="book-cover">
        <span className="cover-top">{project.coverTop}</span>
        <span className="book-title">
          {project.coverLines.map((line, i) => (
            <Fragment key={line}>
              {i > 0 && <br />}
              {i === project.italicLine ? <i>{line}</i> : line}
            </Fragment>
          ))}
        </span>
        <span className="cover-rule" />
        <span className="book-by">
          {project.coverBy[0]}
          <br />
          {project.coverBy[1]}
        </span>
      </span>
      <span className="book-leaf" aria-hidden="true" />
    </button>
  );
}
