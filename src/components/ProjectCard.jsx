import { Link } from "react-router-dom";
import Tag from "./Tag";
import "../styles/component/PageLayout/Projects.css";

export default function ProjectCard({ project }) {
  const { title, category, year, color, description, tech } = project;

  return (
    <article className="full-project-card">
      <div
        className="full-project-card__thumb"
        style={{ background: `${color}15` }}
      >
        <div
          className="full-project-card__icon"
          style={{ background: color }}
        />
        <span className="full-project-card__year">{year}</span>
      </div>

      <div className="full-project-card__body">
        <Tag>{category}</Tag>
        <h3 className="full-project-card__title">{title}</h3>
        <p className="full-project-card__desc">{description}</p>

        <div className="tech-pills">
          {tech.map((t) => (
            <span key={t} className="tech-pill">{t}</span>
          ))}
        </div>
      </div>
    </article>
  );
}
