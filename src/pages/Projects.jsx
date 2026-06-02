import { useState } from "react";
import PageLayout from "../components/PageLayout";
import ProjectCard from "../components/ProjectCard";
import { PROJECTS, PROJECT_CATEGORIES } from "../data/projects";
import "../styles/component/PageLayout/Projects.css";

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <PageLayout>
      <div className="page-container">
        <div className="projects-header">
          <div className="projects-header__left">
            <span className="eyebrow animate-fade-up">Portfolio</span>
            <h1 className="projects-header__title animate-fade-up-d1">
              Projects
            </h1>
          </div>

          <div className="filter-bar animate-fade-up-d2">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-btn${activeFilter === cat ? " filter-btn--active" : ""}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ── Grid ── */}
        <div className="projects-grid">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </PageLayout>
  );
}
