import { useState } from "react";
import PageLayout from "../components/PageLayout";
import SectionHeader from "../components/SectionHeader";
import ServiceCard from "../components/ServiceCard";
import Button from "../components/Button";
import { SERVICES } from "../data/services";
import "../styles/component/PageLayout/Services.css";

export default function Services() {
  const [activeId, setActiveId] = useState(null);

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <PageLayout>
      <div className="page-container">
        <div className="services-page__intro">
          <SectionHeader
            eyebrow="What I Offer"
            title="Services"
            subtitle="End-to-end solutions, from initial concept to shipped product."
            center
          />
        </div>

        {/* ── Cards Grid ── */}
        <div className="services-grid">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              isActive={activeId === service.id}
              onToggle={() => handleToggle(service.id)}
            />
          ))}
        </div>

        {/* ── CTA ── */}
        <div className="services-cta">
          <h3 className="services-cta__title">Not sure where to start?</h3>
          <p className="services-cta__sub">
            Let's have a free 30-minute discovery call.
          </p>
          <Button href="/contact">Schedule a Call</Button>
        </div>
      </div>
    </PageLayout>
  );
}
