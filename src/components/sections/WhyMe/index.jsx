import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import targetIcon from "../../../assets/icons/target.png";
import bulbIcon from "../../../assets/icons/bulb.png";
import plantIcon from "../../../assets/icons/plant.png";
import "./section.css";

const ICONS = [targetIcon, bulbIcon, plantIcon];

// Thẻ phía dưới thu nhỏ dần khi thẻ sau đè lên
function Card({ item, index, total, progress, reduced }) {
  const scale = useTransform(progress, [index / total, 1], [1, 1 - (total - 1 - index) * 0.06]);
  const tilt = useTransform(progress, [index / total, 1], [0, (total - 1 - index) * (index % 2 ? 2 : -2)]);
  return (
    <div className="why-slot" style={{ "--i": index }}>
      <motion.article className={`why-card why-card--${(index % 3) + 1}`} style={reduced ? undefined : { scale, rotate: tilt }}>
        <span className="why-number" aria-hidden="true">{index + 1}</span>
        <div className="why-copy">
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          {item.activities?.length > 0 && (
            <ul className="why-activities">{item.activities.map((x) => <li key={x}>{x}</li>)}</ul>
          )}
        </div>
        <motion.img
          src={ICONS[index % ICONS.length]}
          alt=""
          initial={reduced ? false : { scale: 0, rotate: -60 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: false, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 160, damping: 11 }}
        />
      </motion.article>
    </div>
  );
}

export default function WhyMe() {
  const { t } = useTranslation("whyMe");
  const raw = t("items", { returnObjects: true, defaultValue: [] });
  const items = Array.isArray(raw) ? raw : [];
  const deck = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: deck, offset: ["start start", "end end"] });

  // Nền và quầng sáng đổi màu theo thẻ đang xem
  const aura = useTransform(scrollYProgress, [0.1, 0.45, 0.8], ["#2b1522", "#4b2134", "#1d2b47"]);
  const glow = useTransform(scrollYProgress, [0.1, 0.45, 0.8], ["#b9415f", "#f29aa8", "#7fb4e0"]);

  return (
    <section className="why-section section-pad" id="why">
      <motion.div className="why-aura" style={{ backgroundColor: aura }} aria-hidden="true">
        <motion.i style={{ backgroundColor: glow }} />
        <motion.i style={{ backgroundColor: glow }} />
      </motion.div>
      <div className="container site-container">
        <header className="why-head">
          <span className="eyebrow">{t("eyebrow")}</span>
          <motion.h2
            initial={reduced ? false : { scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ amount: 0.8 }}
            transition={{ type: "spring", stiffness: 120, damping: 14 }}
          >
            {t("title")}
          </motion.h2>
          {ICONS.map((icon, index) => (
            <img key={index} className={`why-orbit why-orbit--${index + 1}`} src={icon} alt="" />
          ))}
        </header>
        <div className="why-deck" ref={deck}>
          {items.map((item, index) => (
            <Card key={index} item={item} index={index} total={items.length} progress={scrollYProgress} reduced={reduced} />
          ))}
          <div className="why-hold" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}