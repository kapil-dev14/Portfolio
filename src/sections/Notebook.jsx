import { skills } from "../data/skills";
export default function Notebook() {
  return (
    <section
      id="notebook"
      className="notebook wrap chapter"
      aria-labelledby="notebook-title"
    >
      <div className="section-head">
        <div>
          <p className="hand side-label">Always a work in progress</p>
          <h2 id="notebook-title">In my notebook.</h2>
        </div>
        <p>The things I work with, learn and revisit.</p>
      </div>
      <div className="notes-grid">
        <div className="notebook-paper">
          <div className="notebook-inner">
            <h3 className="hand">Currently on the learning list</h3>
            <dl className="skills">
              {skills.map(([category, detail]) => (
                <div key={category}>
                  <dt>{category}</dt>
                  <dd>{detail}</dd>
                </div>
              ))}
            </dl>
            <p className="margin-note hand">Learn by actually building.</p>
          </div>
        </div>
        <figure className="desk">
          <img
            src="/assets/desk-photo.jpg"
            alt="A warmly lit wooden desk with a laptop, books, headphones and notebook."
            loading="lazy"
            width="1000"
            height="667"
          />
          <figcaption className="hand">
            A little desk inspiration.
            <small>
              <a
                href="https://unsplash.com/photos/a-modern-desk-setup-with-laptop-and-books-xjyHDnA93Pk"
                target="_blank"
                rel="noopener"
              >
                Photo by Logan Weaver · Unsplash
              </a>
            </small>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
