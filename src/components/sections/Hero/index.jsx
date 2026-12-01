import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import Button from "../../common/Button";
import site from "../../../data/site.json";
import "./section.css";

export default function Hero() {
 const { t } = useTranslation(["hero", "common"]);
 return <section className="hero-section" id="top">
  <div className="container site-container hero-grid">
   <div className="hero-copy">
    <span className="eyebrow">{t("eyebrow")}</span>
    <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:.8,ease:[.22,1,.36,1]}}>{t("title")} <em>{t("titleAccent")}</em></motion.h1>
    <p>{t("description")}</p>
    <div className="hero-actions"><Button href={`mailto:${site.email}`}>{t("common:letsConnect")} ↗</Button><Button href="#work" variant="text">{t("common:exploreWork")} ↓</Button></div>
    <span className="hero-note">{t("note")}</span>
   </div>
   <motion.div className="hero-visual" initial={{opacity:0,scale:.94}} animate={{opacity:1,scale:1}} transition={{duration:1,delay:.15}}>
    <div className="hero-image-glow" aria-hidden="true" />
    <div className="hero-image-placeholder">
     <span>ADD YOUR PORTRAIT IMAGE</span>
    </div>
    <div className="hero-satellite hero-satellite--pearl" aria-hidden="true"><i /></div>
    <div className="hero-satellite hero-satellite--rose" aria-hidden="true"><i /></div>
    <div className="hero-satellite hero-satellite--blue" aria-hidden="true"><i /></div>
    <div className="hero-satellite hero-satellite--spark" aria-hidden="true">✳</div>
    <div className="hero-satellite hero-satellite--tiny" aria-hidden="true" />
    <span className="hero-star hero-star--one" aria-hidden="true">✦</span>
    <span className="hero-star hero-star--two" aria-hidden="true">✧</span>
   </motion.div>
  </div>
  <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
 </section>;
}
