import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion } from "motion/react";
import targetIcon from "../../../assets/icons/target.png";
import bulbIcon from "../../../assets/icons/bulb.png";
import "./section.css";

const KEYWORDS = /(chiến lược|nội dung|thiết kế|strategy|content|design)/i;

// [ký hiệu, trái %, trên %, cỡ px, thời gian bay s]
const FLYERS = [
  ["✦", 4, 8, 34, 5], ["♡", 92, 12, 40, 7], ["✳", 47, 4, 28, 6], ["●", 2, 52, 18, 4],
  ["✿", 95, 55, 38, 8], ["★", 30, 90, 26, 5], ["✦", 70, 93, 44, 6], ["○", 62, 40, 30, 7]
];

export default function About() {
  const { t } = useTranslation("about");
  const rawValues = t("values", { returnObjects: true, defaultValue: [] });
  const values = Array.isArray(rawValues) ? rawValues : [];
  const [hello, ...rest] = t("title").split(/(?<=\.)\s+/);
  const board = useRef(null);
  const reduced = useReducedMotion();
  const [flipped, setFlipped] = useState({});
  const [canDrag, setCanDrag] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 992px)");
    const update = () => setCanDrag(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const drop = (delay) => ({
    initial: reduced ? { opacity: 0 } : { opacity: 0, y: -90, scale: 1.25 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true },
    transition: { type: "spring", stiffness: 180, damping: 16, delay }
  });

  return (
    <section className="about-section section-pad" id="about">
      <div className="about-flyers" aria-hidden="true">
        {FLYERS.map(([icon, x, y, size, time], i) => (
          <span key={i} style={{ left: `${x}%`, top: `${y}%`, fontSize: size, animationDuration: `${time}s`, animationDelay: `-${i}s` }}>{icon}</span>
        ))}
      </div>
      <div className="about-wrap" ref={board}>
        <header className="about-head">
          <div>
            <span className="eyebrow">{t("eyebrow")}</span>
            <h2 className="about-title">
              <span aria-label={hello}>
                {hello.split(" ").map((word, w, words) => (
                  <span className="about-word" key={w} aria-hidden="true">
                    {Array.from(word).map((char, c) => (
                      <i key={c} style={{ animationDelay: `${(words.slice(0, w).join("").length + c) * 0.09}s` }}>{char}</i>
                    ))}
                    {w < words.length - 1 ? "\u00A0" : ""}
                  </span>
                ))}
              </span>
              {rest.length > 0 && <em>{rest.join(" ")}</em>}
            </h2>
          </div>
          <p className="about-intro">
            {t("description").split(KEYWORDS).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))}
          </p>
        </header>

        <div className="mood-board">
          <motion.figure className="mood-polaroid" {...drop(0)}>
            <div className="mood-id">
              <small>{t("idHello")}</small>
              <strong>{t("idName")}</strong>
              <span>{t("idRole")}</span>
              <img className="mood-id-icon mood-id-icon--1" src={targetIcon} alt="" />
              <img className="mood-id-icon mood-id-icon--2" src={bulbIcon} alt="" />
              <i className="mood-id-code" />
            </div>
          </motion.figure>

          <div className="mood-notes">
            {values.map((value, index) => (
              // key theo vị trí để giữ chỗ đã kéo khi đổi ngôn ngữ
              <motion.div key={index} className={`mood-slot mood-slot--${index + 1}`} {...drop(0.15 + index * 0.12)}>
                <motion.button
                  type="button"
                  className={`mood-note ${flipped[index] ? "is-flipped" : ""} ${index === 0 && Object.keys(flipped).length === 0 ? "is-peeking" : ""}`}
                  aria-pressed={Boolean(flipped[index])}
                  drag={canDrag}
                  dragConstraints={board}
                  dragElastic={0.45}
                  dragTransition={{ bounceStiffness: 260, bounceDamping: 9 }}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  whileDrag={{ scale: 1.1, rotate: 0, zIndex: 10 }}
                  onTap={() => setFlipped((current) => ({ ...current, [index]: !current[index] }))}
                >
                  <span className="mood-card">
                    <span className="mood-face"><b>{value.title}</b></span>
                    <span className="mood-face mood-face--back">{value.text}</span>
                  </span>
                </motion.button>
              </motion.div>
            ))}
          </div>

          <span className="mood-sticker mood-sticker--a" aria-hidden="true">✦ strategy</span>
          <span className="mood-sticker mood-sticker--b" aria-hidden="true">content ♡</span>
        </div>
      </div>
    </section>
  );
}