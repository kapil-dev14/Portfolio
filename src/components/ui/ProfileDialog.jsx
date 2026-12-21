export default function ProfileDialog({ dialogRef }) {
  function close() {
    dialogRef.current?.close();
  }
  function handleBackdrop(event) {
    if (event.target !== event.currentTarget) return;
    const box = event.currentTarget.getBoundingClientRect();
    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    )
      close();
  }
  return (
    <dialog
      id="profile"
      ref={dialogRef}
      aria-labelledby="profile-name"
      onClick={handleBackdrop}
    >
      <form method="dialog">
        <button autoFocus aria-label="Close profile">
          ×
        </button>
      </form>
      <p className="hand side-label">A little about me</p>
      <h2 id="profile-name">
        Hi, I'm Kapil<span className="red">.</span>
      </h2>
      <p>
        I'm a full-stack developer from Nepal. I work with React, Node.js and
        MongoDB. Lately I’ve been learning more about how to design databases
        for the apps I build.
      </p>
      <p>
        I built The Unwritten Hour to give my poems and stories a home. On
        weekends, you’ll often find me following Formula 1 or watching football.
      </p>
      <div className="intro-links">
        <a className="ink-link" href="#work" onClick={close}>
          My projects
        </a>
        <a className="ink-link" href="#writing" onClick={close}>
          My writing
        </a>
      </div>
    </dialog>
  );
}
