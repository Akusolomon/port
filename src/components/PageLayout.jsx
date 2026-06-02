import Footer from "./Footer";
import "../styles/component/page/components.css";

/**
 * PageLayout
 * Wraps every page with the top offset and footer.
 */
export default function PageLayout({ children }) {
  return (
    <div className="page-wrapper">
      {children}
      <Footer />
    </div>
  );
}
