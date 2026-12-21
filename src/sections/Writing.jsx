export default function Writing() {
  return (
    <section
      id="writing"
      className="writing wrap chapter"
      aria-labelledby="writing-title"
    >
      <div className="writing-copy">
        <p className="hand side-label">Away from the editor</p>
        <h2 id="writing-title">
          Sometimes I write
          <br />
          something besides code.
        </h2>
        <p>
          Poems, novels, essays, and notes. An independent little space for
          thoughts that don't always fit anywhere else.
        </p>
        <a
          className="ink-link"
          href="https://blog-website-khaki-phi.vercel.app/"
          target="_blank"
          rel="noopener"
        >
          Read The Unwritten Hour
        </a>
      </div>
      <div className="letter-sheet">
        <p className="hand">Dear reader,</p>
        <p className="letter-excerpt">
          Some things belong in a line of code. Others belong on a page.
        </p>
        <div className="letter-sign hand">— Kapil</div>
        <a
          href="https://blog-website-khaki-phi.vercel.app/"
          target="_blank"
          rel="noopener"
          className="letter-link"
        >
          Open my blog
        </a>
      </div>
    </section>
  );
}
