import { useTranslation } from "react-i18next";
import site from "../../data/site.json";
import SocialLinks from "../common/SocialLinks";
import "./Footer/footer.css";

export default function Footer() {
  const { t } = useTranslation(["footer", "header", "contact"]);
  return (
    <footer className="site-footer">
      <div className="container site-container">
        <div className="footer-hero">
          <h2>{t("headline")}</h2>
          <button type="button" onClick={() => window.dispatchEvent(new Event("open-contact"))}>{t("contact:button")} ↗</button>
        </div>
        <nav className="footer-pills">
          {["about", "journey", "work", "testimonials"].map((key) => (
            <a key={key} href={`#${key}`}>{t(`header:${key}`)}</a>
          ))}
        </nav>
        <div className="footer-contact">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          {site.phone && <a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a>}
          <SocialLinks />
        </div>
        <p className="footer-word" aria-hidden="true">{site.brand}</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}. {t("rights")}</span>
          <a href="#top">{t("backToTop")} ↑</a>
        </div>
      </div>
    </footer>
  );
}
