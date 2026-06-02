import { Link } from "react-router-dom";
import "../styles/component/PageLayout/Footer.css";

const SOCIALS = ["GitHub", "LinkedIn", "Dribbble"];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div>
          <p className="footer__brand-name">Melaku Solomon</p>
          <p className="footer__brand-role">Full-Stack Developer &amp; Designer</p>
        </div>

        <ul className="footer__socials">
          {SOCIALS.map((name) => (
            <li key={name}>
              <a href="#" className="footer__social-link">{name}</a>
            </li>
          ))}
        </ul>

        <p className="footer__copy">© 2026 Melaku Solomon</p>
      </div>
    </footer>
  );
}
