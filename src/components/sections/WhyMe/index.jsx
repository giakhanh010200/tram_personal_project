import { useTranslation } from "react-i18next";
import "./section.css";
export default function WhyMe() {
 const {t}=useTranslation("whyMe"); const items=t("items",{returnObjects:true});
 return <section className="why-section section-pad"><div className="container site-container"><span className="eyebrow">{t("eyebrow")}</span><h2>{t("title")}</h2><div className="why-grid">{items.map((x,i)=><article key={x.title}><span>0{i+1}</span><h3>{x.title}</h3><p>{x.text}</p></article>)}</div></div></section>;
}
