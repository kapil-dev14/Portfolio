import { Link } from "react-router-dom";
export default function NotFound() {
  return (
    <div className="error-page">
      <main className="error-sheet">
        <Link className="signature" to="/">
          kapil<span>.</span>
        </Link>
        <div className="red-flag" aria-hidden="true">
          <span />
        </div>
        <p className="hand side-label">Red flag.</p>
        <h1>This page is off track.</h1>
        <p>
          The road ends here, but there's more to explore back at the start.
        </p>
        <Link className="ink-link" to="/">
          Back to the start
        </Link>
      </main>
    </div>
  );
}
