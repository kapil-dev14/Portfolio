import PitPass from "../components/ui/PitPass";
export default function Hero({ onOpenProfile }) {
  return (
    <section id="home" className="cover wrap" aria-labelledby="intro-title">
      <div className="hero-art" aria-hidden="true" />
      <div className="cover-content">
        <h1 id="intro-title">
          Hi, I'm Kapil<span className="red">.</span>
        </h1>
        <p className="lede">
          I build things for the web.
          <br />
          <em>And I write, too.</em>
        </p>
        <p className="bio">
          A developer exploring full-stack JavaScript, one project at a time. I
          like good books, race weekends, music and the occasional detour.
        </p>
        <div className="intro-links">
          <button
            className="profile-button"
            aria-haspopup="dialog"
            aria-controls="profile"
            type="button"
            onClick={onOpenProfile}
          >
            Profile
          </button>
          <a href="#work" className="ink-link">
            Explore my work
          </a>
          <a href="#writing" className="ink-link">
            Read my writing
          </a>
        </div>
        <p className="hand signed">Glad you're here.</p>
      </div>
      <PitPass />
      <p className="cover-credit">
        <a
          href="https://unsplash.com/photos/a-village-nestled-at-the-base-of-a-snow-capped-mountain-MTzI40OPIGM"
          target="_blank"
          rel="noopener"
        >
          Photo by Sagar Mainali · Unsplash
        </a>
      </p>
    </section>
  );
}
