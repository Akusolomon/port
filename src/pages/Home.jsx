import { Link } from "react-router-dom";
import PageLayout from "../components/PageLayout";
import Button from "../components/Button";
import Tag from "../components/Tag";
import { STATS, TECH_MARQUEE } from "../data/about";
import { PROJECTS } from "../data/projects";
import "../styles/component/PageLayout/Home.css";

const FEATURED = PROJECTS.slice(0, 3);

export default function Home() {
  return (
    <PageLayout>
      <section className="hero">
        <div className="hero__grid">
          <div>
            <span className="hero__eyebrow animate-fade-up">
              Available for work
            </span>

            <h1 className="hero__heading animate-fade-up-d1">
              Crafting digital
              <br />
              <em>experiences</em>
              <br />
              that matter.
            </h1>

            <p className="hero__description animate-fade-up-d2">
              I'm Melaku, a full-stack developer and UI designer. I build
              performant, beautiful products from concept to deployment.
            </p>

            <div className="hero__actions animate-fade-up-d3">
              <Button href="/projects">View My Work</Button>
              <Button variant="outline" href="/contact">
                Let's Talk
              </Button>
            </div>
          </div>

          <div className="animate-fade-up-d2">
            <div className="hero__visual">
              <div className="hero__visual-inner">
                <div className="hero__circle-deco" />
                <div className="hero__square-deco" />
                <p className="hero__monogram">MS</p>

                <div className="hero__stats">
                  {STATS.map(({ number, label }) => (
                    <div key={label} className="hero__stat">
                      <p className="hero__stat-number">{number}</p>
                      <p className="hero__stat-label">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="marquee-strip">
        <div className="marquee-track">
          {TECH_MARQUEE.map((tech, i) => (
            <span key={i} className="marquee-item">
              {tech} <span className="marquee-dot">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── Featured Work ── */}
      <section className="featured">
        <div className="featured__header">
          <div className="featured__title-block">
            <span className="eyebrow">Selected Work</span>
            <h2>Featured Projects</h2>
          </div>
          <Button variant="outline" href="/projects">
            All Projects →
          </Button>
        </div>

        <div className="featured__grid">
          {FEATURED.map(({ id, title, category, color }) => (
            <Link to="/projects" key={id} className="project-card">
              <div
                className="project-card__thumb"
                style={{ background: `${color}18` }}
              >
                <div
                  className="project-card__icon"
                  style={{ background: color }}
                />
              </div>
              <div className="project-card__body">
                <Tag>{category}</Tag>
                <h3 className="project-card__title">{title}</h3>
                <p className="project-card__cta">View Case Study →</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageLayout>
  );
}
