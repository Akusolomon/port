import PageLayout from "../components/PageLayout";
import { SKILLS, TIMELINE } from "../data/about";
import "../styles/component/PageLayout/About.css";
export default function About() {
  return (
    <PageLayout>
      <div className="page-container">
        <div className="about-header">
          <span className="section-header__eyebrow animate-fade-up">
            About Me
          </span>
          <div className="about-header__grid">
            <h1 className="about-header__heading animate-fade-up-d1">
              Turning ideas into <em>elegant</em> code.
            </h1>
            <div className="animate-fade-up-d2">
              <p className="about-header__text">
                I'm a full-stack developer with 5+ years of experience crafting
                digital products that are fast, accessible, and visually
                compelling.
              </p>
              <p className="about-header__text">
                I'm obsessed with the intersection of engineering and design —
                writing clean, maintainable code that also feels delightful to
                use.
              </p>
            </div>
          </div>
        </div>

        <section className="skills-section">
          <span className="skills-section__eyebrow">Skills &amp; Tools</span>
          <div className="skills-grid">
            {SKILLS.map(({ category, items }) => (
              <div key={category} className="skill-card">
                <h3 className="skill-card__title">{category}</h3>
                <div className="skill-card__tags">
                  {items.map((item) => (
                    <span key={item} className="skill-pill">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="timeline-section">
          <span className="timeline-section__eyebrow">Experience</span>
          <div className="timeline">
            <div className="timeline__line" />
            {TIMELINE.map(({ year, role, place, description }) => (
              <div key={year} className="timeline__item">
                <span className="timeline__year">{year}</span>
                <div className="timeline__dot" />
                <div className="timeline__content">
                  <h3 className="timeline__role">{role}</h3>
                  <p className="timeline__place">{place}</p>
                  <p className="timeline__desc">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
