import { useRef, useState } from "react";
import { projects } from "../data/projects";
import ProjectBook from "../components/ui/ProjectBook";
import ProjectSpread from "../components/ui/ProjectSpread";

export default function Bookshelf() {
  const [active, setActive] = useState(projects[0].id);
  const buttonRefs = useRef({});
  const selected = projects.find((project) => project.id === active);
  function close() {
    setActive(null);
    buttonRefs.current[active]?.focus();
  }
  return (
    <section
      id="work"
      className="work wrap chapter"
      aria-labelledby="work-title"
    >
      <div className="section-head">
        <div>
          <p className="hand side-label">The workbench</p>
          <h2 id="work-title">My little bookshelf.</h2>
        </div>
        <p>
          Projects I've learned from and enjoyed making.
          <br />
          Pick a book to see what's inside.
        </p>
      </div>
      <div className="shelf-scene">
        <div className="books">
          {projects.map((project) => (
            <ProjectBook
              key={project.id}
              project={project}
              expanded={active === project.id}
              buttonRef={(node) => {
                buttonRefs.current[project.id] = node;
              }}
              onSelect={() =>
                setActive((previous) =>
                  previous === project.id ? null : project.id,
                )
              }
            />
          ))}
          <div className="shelf-bookend" aria-hidden="true">
            <span className="hand">more to come...</span>
            <div className="bookend-stack">
              <div />
              <div />
              <div />
            </div>
          </div>
        </div>
        <div className="shelf-edge" aria-hidden="true" />
      </div>
      <ProjectSpread
        key={active ?? "closed"}
        project={selected}
        onClose={close}
      />
    </section>
  );
}
