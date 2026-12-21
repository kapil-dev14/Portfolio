export default function Contact() {
  return (
    <section
      id="contact"
      className="contact wrap chapter"
      aria-labelledby="contact-title"
    >
      <div>
        <p className="hand side-label">The finish line, for now.</p>
        <h2 id="contact-title">Find me elsewhere.</h2>
        <p>
          I'm open to connecting with people who enjoy building things for the
          web.
        </p>
      </div>
      <div className="contact-links">
        <a
          href="https://github.com/kapil-dev14"
          target="_blank"
          rel="noopener"
          className="ink-link"
        >
          GitHub
        </a>
        <a
          href="https://blog-website-khaki-phi.vercel.app/"
          target="_blank"
          rel="noopener"
          className="ink-link"
        >
          My blog
        </a>
        <a
          href="https://www.instagram.com/_kdb._.14/"
          target="_blank"
          rel="noopener"
          className="ink-link"
        >
          Instagram
        </a>
      </div>
    </section>
  );
}
