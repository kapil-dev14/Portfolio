import { navigation } from "../../data/navigation";
export default function Navbar() {
  return (
    <header className="top" id="top">
      <a href="/" className="signature" aria-label="Kapil, home">
        kapil<span>.</span>
      </a>
      <nav aria-label="Main navigation">
        {navigation.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a
        className="git nav-git"
        href="https://github.com/kapil-dev14"
        target="_blank"
        rel="noopener"
      >
        GitHub
      </a>
    </header>
  );
}
