import "../styles/component/page/components.css";

/**
 * SectionHeader
 * Renders a consistent eyebrow + title + optional subtitle block.
 */
export default function SectionHeader({ eyebrow, title, subtitle, center = false }) {
  return (
    <div
      className="section-header"
      style={center ? { textAlign: "center" } : {}}
    >
      {eyebrow && (
        <span className="section-header__eyebrow">{eyebrow}</span>
      )}
      <h2 className="section-header__title">{title}</h2>
      {subtitle && (
        <p
          className="section-header__subtitle"
          style={center ? { margin: "14px auto 0" } : {}}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
