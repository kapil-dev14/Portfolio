export default function Footer({ onReplay, reducedMotion }) {
  return (
    <footer className="wrap footer">
      <span>Kapil · Made with curiosity.</span>
      <div>
        {!reducedMotion && (
          <button className="text-button" type="button" onClick={onReplay}>
            Replay intro
          </button>
        )}
        <a href="#top">Back to top</a>
      </div>
    </footer>
  );
}
