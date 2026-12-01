import { useTranslation } from "react-i18next";
import SectionHeading from "../../common/SectionHeading";
import "./section.css";
export default function About() {
 const { t } = useTranslation("about"); const values=t("values",{returnObjects:true}); const portrait=t("image",{defaultValue:""});
 return (
  <section className="about-section section-pad" id="about">
   <div className="container site-container">
    <div className="about-manifesto">
     <span className="eyebrow">{t("eyebrow")}</span>
     <h2>{t("title")}</h2>
    </div>
    <div className="about-story">
     <div className="about-story-copy">
      <span className="about-side-note">A MIND THAT<br/>KEEPS EXPLORING</span>
      <p>{t("description")}</p>
      <span className="about-signature">TRÂM <i>✳</i> DIGITAL MARKETING</span>
     </div>
     <div className="about-portrait-stage">
      <div className="about-portrait-halo" aria-hidden="true" />
      <div className="about-image-placeholder">
       {portrait ? <img src={portrait} alt={t("imageAlt",{defaultValue:"Portrait"})} /> : <span>ADD A PERSONAL PHOTO</span>}
      </div>
      <span className="about-photo-caption">THE PERSON BEHIND THE WORK</span>
      <span className="about-photo-index">01 / 04</span>
      <i className="about-orbit-dot about-orbit-dot--one" aria-hidden="true" />
      <i className="about-orbit-dot about-orbit-dot--two" aria-hidden="true" />
      <span className="about-portrait-star" aria-hidden="true">✳</span>
     </div>
    </div>
    <div className="about-values">
     <div className="about-values-heading"><span>WHAT GUIDES ME</span><i>↓</i></div>
     <div className="value-list">{values.map((v,i)=><article key={v.title}><span>0{i+1}</span><div><b>{v.title}</b><p>{v.text}</p></div></article>)}</div>
    </div>
   </div>
  </section>
 );
}
