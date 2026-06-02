import { Link } from "react-router-dom";
import "../styles/component/page/components.css";

/**
 * Button
 * @param {string}   variant   "primary" | "outline"
 * @param {string}   [href]    If provided, renders as a <Link>
 * @param {function} [onClick] Click handler when not a link
 * @param {string}   [type]    button type (submit / button)
 */
export default function Button({
  children,
  variant = "primary",
  href,
  onClick,
  type = "button",
  className = "",
}) {
  const cls = `btn btn--${variant} ${className}`.trim();

  if (href) {
    return (
      <Link to={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
