import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { animate, motion, useInView, useReducedMotion } from "motion/react";
import targetIcon from "../../../assets/icons/target.webp";
import bulbIcon from "../../../assets/icons/bulb.webp";
import "./section.css";

const KEYWORDS = /(chiến lược|nội dung|thiết kế|strategy|content|design)/i;

// [ký hiệu, trái %, trên %, cỡ px, thời gian bay s]
const FLYERS = [
  ["✦", 4, 8, 34, 5], ["♡", 92, 12, 40, 7], ["✳", 47, 4, 28, 6], ["●", 2, 52, 18, 4],
  ["✿", 95, 55, 38, 8], ["★", 30, 90, 26, 5], ["✦", 70, 93, 44, 6], ["○", 62, 40, 30, 7]
];

function CountUp({ value, reduced }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const match = String(value).match(/^(\d+)(.*)$/);
  const [n, setN] = useState(match ? (reduced ? +match[1] : 0) : 0);
  useEffect(() => {
    if (!seen || !match || reduced) return undefined;
    const run = animate(0, +match[1], { duration: 1.8, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => run.stop();
  }, [seen]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref}>{match ? `${String(n).padStart(match[1].length, "0")}${match[2]}` : value}</span>;
}

const FROM = [{ x: -240, y: 50 }, { x: 0, y: -140 }, { x: 240, y: 50 }];

export default function About() {
  const { t } = useTranslation("about");
  const rawValues = t("values", { returnObjects: true, defaultValue: [] });
  const values = Array.isArray(rawValues) ? rawValues : [];
  const list = (key) => {
    const value = t(key, { returnObjects: true, defaultValue: [] });
    return Array.isArray(value) ? value : [];
  };
  const [hello, ...rest] = t("title").split(/(?<=\.)\s+/);
  const board = useRef(null);
  const band = useRef(null);
  const bandSeen = useInView(band, { once: true, amount: 0.15 });
  const [kit, setKit] = useState(0);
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

        <div className="about-float" ref={band}>
          {list("stats").map((stat, i) => (
            <div key={i} className={`float-slot float-slot--${i + 1}`}>
              <motion.div
                className={`float-stat float-stat--${(i % 3) + 1}`}
                initial={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.5, ...FROM[i % 3] }}
                animate={bandSeen ? { opacity: 1, x: 0, y: 0, scale: 1 } : undefined}
                transition={{ type: "spring", stiffness: 70, damping: 12, delay: 0.2 + i * 0.18 }}
                drag={canDrag}
                dragConstraints={band}
                dragElastic={0.4}
                whileHover={{ scale: 1.08, rotate: 0 }}
                whileDrag={{ scale: 1.12, zIndex: 10 }}
              >
                <b><CountUp value={stat.value} reduced={reduced} /></b>
                <span>{stat.label}</span>
              </motion.div>
            </div>
          ))}

          <div className="float-slot float-slot--kit">
            <motion.div
              className="float-kit"
              {...drop(0.5)}
              drag={canDrag}
              dragConstraints={band}
              dragElastic={0.4}
              whileDrag={{ scale: 1.04, zIndex: 10 }}
            >
              <h3>{t("skillsTitle")}</h3>
              <div className="kit-tabs">
                {list("skills").map((g, i) => (
                  <button key={g.title} type="button" className={i === kit ? "is-on" : ""} aria-pressed={i === kit} onClick={() => setKit(i)}>
                    {g.title}
                  </button>
                ))}
              </div>
              <motion.p key={kit} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                {(list("skills")[kit]?.items || []).map((k) => <span key={k}>{k}</span>)}
              </motion.p>
            </motion.div>
          </div>
        </div>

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

        <h3 className="about-script">{t("processTitle")}</h3>
        <ol className="about-bubbles">
          {list("process").map((step, i) => (
            <motion.li
              key={step}
              className="bubble"
              style={{ "--i": i }}
              initial={reduced ? { opacity: 0 } : { opacity: 0, y: 90, scale: 0.4 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 90, damping: 11, delay: i * 0.1 }}
              whileHover={{ scale: 1.14, rotate: i % 2 ? 6 : -6 }}
              whileTap={{ scale: 0.78 }}
            >
              <i>{i + 1}</i>
              <span>{step}</span>
            </motion.li>
          ))}
          {Array.from({ length: 9 }, (_, k) => <em key={k} className="bubble-rise" style={{ "--k": k }} aria-hidden="true" />)}
        </ol>
      </div>
    </section>
  );
}