import "../styles/component/PageLayout/Services.css";

export default function ServiceCard({ service, isActive, onToggle }) {
  const { icon, number, title, description, features, price } = service;

  return (
    <div
      className={`service-card${isActive ? " service-card--active" : ""}`}
      onClick={onToggle}
    >
      <div className="service-card__top">
        <span className="service-card__icon">{icon}</span>
        <span className="service-card__number">{number}</span>
      </div>

      <h2 className="service-card__title">{title}</h2>
      <p className="service-card__desc">{description}</p>

      {isActive && (
        <ul className="service-card__features">
          {features.map((f) => (
            <li key={f} className="service-card__feature-item">
              <span className="service-card__feature-arrow">→</span>
              {f}
            </li>
          ))}
        </ul>
      )}

      <div className="service-card__footer">
        <span className="service-card__price">{price}</span>
        <span className="service-card__toggle-hint">
          {isActive ? "▲ Less" : "▼ Details"}
        </span>
      </div>
    </div>
  );
}
