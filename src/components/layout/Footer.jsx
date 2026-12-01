import { useTranslation } from "react-i18next";
import site from "../../data/site.json";
import SocialLinks from "../common/SocialLinks";
import "./Footer/footer.css";
export default function Footer() {
 const {t}=useTranslation("footer");
 return <footer className="site-footer"><div className="container site-container footer-top"><a className="brand-mark" href="#top">{site.brand}</a><p>{t("note")}</p><SocialLinks/></div><div className="container site-container footer-bottom"><span>© {new Date().getFullYear()} {site.name}. {t("rights")}</span><a href="#top">{t("backToTop")} ↑</a></div></footer>;
}
