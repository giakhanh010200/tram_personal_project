import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { GraduationCap, Sparkles } from "lucide-react";
import notebookIcon from "../../../assets/icons/notebook.webp";
import bulbIcon from "../../../assets/icons/bulb.webp";
import rocketIcon from "../../../assets/icons/rocket.webp";
import plantIcon from "../../../assets/icons/plant.webp";
import sparklingIcon from "../../../assets/icons/sparkling.webp";
import { Orbit, SIDES } from "./Orbit";
import SearchIntro from "./SearchIntro";
import { CLOUD_IMAGES, SKY } from "./Clouds";
import "./section.css";

const BADGE_ICONS = [notebookIcon, bulbIcon, rocketIcon, plantIcon];
// [trái %, trên %, cỡ px, độ trễ s]
const SPARKLES = [
  [12, 6, 44, 0], [84, 10, 30, 1.2], [48, 3, 26, 2.1], [66, 27, 40, 0.6], [6, 38, 28, 1.7],
  [52, 46, 34, 2.6], [92, 52, 46, 0.9], [22, 63, 38, 2.2], [58, 74, 28, 0.3], [90, 88, 36, 1.5]
];


const QUERY = { vi: "hành trình của Trâm", en: "Trâm’s journey" };
const PLANE = "M-13 -1 13 -13 5 14 -1 3Z M-1 3 13 -13";

const TYPE = {
  vi: { education: "Học vấn", journey: "Trải nghiệm" },
  en: { education: "Education", journey: "Experience" }
};

export default function EducationJourney() {
  const { t, i18n } = useTranslation(["journey", "beyondMyProfile"]);
  const list = (key) => {
    const value = t(key, { returnObjects: true, defaultValue: [] });
    return Array.isArray(value) ? value : [];
  };
  const education = list("beyondMyProfile:tabs").find((tab) => /education|học vấn/i.test(tab.label || ""))?.items || [];
  const entries = [
    ...education.map((i) => ({ year: i.period, title: i.title, text: i.description, place: i.place, type: "education" })),
    ...list("journey:items").map((i) => ({ year: i.year, title: i.title, text: i.text, place: i.place, lesson: i.lesson, result: i.result, type: "journey" }))
  ];
  const labels = TYPE[i18n.resolvedLanguage] || TYPE.en;

  const intro = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: intro, offset: ["start start", "end end"] });
  const titleScale = useTransform(scrollYProgress, [0.42, 0.72], [1, 0.04]);
  const titleRotate = useTransform(scrollYProgress, [0.42, 0.72], [0, 135]);
  const lineLeft = useTransform(scrollYProgress, [0.12, 0.3, 0.45], ["0vw", "-18vw", "0vw"]);
  const lineRight = useTransform(scrollYProgress, [0.12, 0.3, 0.45], ["0vw", "18vw", "0vw"]);
  const planeScale = useTransform(scrollYProgress, [0.64, 0.72], [0, 1]);
  const titleOpacity = useTransform(scrollYProgress, (v) => Math.min(1, Math.max(0, (0.68 - v) / 0.1)));
  const titleVisibility = useTransform(scrollYProgress, (v) => (v >= 0.68 ? "hidden" : "visible"));
  const titleY = useTransform(scrollYProgress, [0.42, 0.72], ["0vh", "24vh"]);
  const leftCloud = useTransform(scrollYProgress, [0.1, 1], ["0%", "-130%"]);
  const rightCloud = useTransform(scrollYProgress, [0.1, 1], ["0%", "130%"]);
  const trail = useRef(null);
  const [ready, setReady] = useState(false);
  const [flying, setFlying] = useState(false);
  const open = useCallback(() => setReady(true), []);
  useMotionValueEvent(scrollYProgress, "change", (value) => { if (value > 0.08) setReady(true); });
  const planeTop = useTransform(scrollYProgress, [0.72, 1], ["74vh", "90vh"]);
  const planeOpacity = useTransform(scrollYProgress, [0.64, 0.7], [0, 1]);
  const planeTail = useTransform(scrollYProgress, [0.74, 1], ["0vh", "9vh"]);
  const ink = useRef(null);
  const spark = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0, d: "" });
  const [lit, setLit] = useState(0);
  const nodes = useRef([]);

  // Vẽ đường cong đi qua đúng vị trí từng mốc
  useEffect(() => {
    const box = trail.current;
    const draw = () => {
      const w = box.clientWidth;
      const h = box.clientHeight;
      const narrow = w < 768;
      nodes.current = [...box.querySelectorAll(".trail-step")].map((step, i) => ({
        x: narrow ? 20 : w * (i % 2 ? 0.86 : 0.14),
        y: step.offsetTop + step.offsetHeight / 2
      }));
      const points = [{ x: narrow ? 20 : w / 2, y: 0 }, ...nodes.current, { x: narrow ? 20 : w / 2, y: h }];
      const d = points.reduce((path, p, i) => {
        if (!i) return `M ${p.x} ${p.y}`;
        const q = points[i - 1];
        const mid = (q.y + p.y) / 2;
        // đẩy điểm điều khiển ra ngoài để vòng cung phình rộng hơn
        const bulge = (x) => (narrow || x === w / 2 ? x : x + (x < w / 2 ? -1 : 1) * w * 0.09);
        return `${path} C ${bulge(q.x)} ${mid}, ${bulge(p.x)} ${mid}, ${p.x} ${p.y}`;
      }, "");
      setSize({ w, h, d });
    };
    const observer = new ResizeObserver(draw);
    observer.observe(box);
    draw();
    return () => observer.disconnect();
  }, [entries.length, i18n.resolvedLanguage]);

  // Đốm sáng đi theo vị trí cuộn
  useEffect(() => {
    const path = ink.current;
    if (!size.d || !path) return undefined;
    const total = path.getTotalLength();
    const update = () => {
      const target = Math.min(size.h, Math.max(0, window.innerHeight * 0.6 - trail.current.getBoundingClientRect().top));
      let low = 0;
      let high = total;
      for (let i = 0; i < 18; i += 1) {
        const middle = (low + high) / 2;
        if (path.getPointAtLength(middle).y < target) low = middle;
        else high = middle;
      }
      const point = path.getPointAtLength(low);
      path.style.strokeDasharray = `${total}`;
      path.style.strokeDashoffset = `${total - low}`;
      const ahead = path.getPointAtLength(Math.min(total, low + 4));
      const behind = path.getPointAtLength(Math.max(0, low - 4));
      const angle = (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) / Math.PI + 45;
      spark.current.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      spark.current.style.opacity = target > 2 ? 1 : 0;
      setFlying(target > 2);
      setLit(nodes.current.filter((node) => node.y <= target + 2).length);
    };
    update();
    let raf = 0;
    let on = true;
    const onScroll = () => {
      if (!on || raf) return;
      raf = requestAnimationFrame(() => { raf = 0; update(); });
    };
    const watcher = new IntersectionObserver(([entry]) => { on = entry.isIntersecting; update(); }, { rootMargin: "200px" });
    watcher.observe(trail.current);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      watcher.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [size]);

  return (
    <section className="education-journey-section section-pad" id="journey">
      <div className="sky-clouds" aria-hidden="true">
        {SKY.map(([top, width, time, opacity], i) => (
          <img
            className="real-cloud"
            key={`cloud-${i}`}
            src={CLOUD_IMAGES[i % CLOUD_IMAGES.length]}
            alt=""
            style={{ top: `${top}%`, width, opacity, animationDuration: `${time}s`, animationDelay: `-${(time * ((i * 3) % 7)) / 7}s` }}
          />
        ))}
        <b className="mist mist--1" />
        <b className="mist mist--2" />
        <b className="mist mist--3" />
        {SPARKLES.map(([x, y, width, delay], i) => (
          <img className="twinkle" key={i} src={sparklingIcon} alt="" style={{ left: `${x}%`, top: `${y}%`, width, animationDelay: `-${delay}s` }} />
        ))}
      </div>

      <div className="trail-intro" ref={intro}>
        <div className={`trail-stage ${ready ? "is-ready" : ""}`}>
          {!reduced && !flying && (
            <motion.div className="intro-plane" style={{ top: planeTop, opacity: planeOpacity, scale: planeScale }} aria-hidden="true">
              <motion.i style={{ height: planeTail }} />
              <svg viewBox="-16 -16 32 32" width="46" height="46"><path d={PLANE} transform="rotate(135)" /></svg>
            </motion.div>
          )}
          {!reduced && [leftCloud, rightCloud].map((x, side) => (
            <motion.div key={side} className={`curtain curtain--${side}`} style={{ x }} aria-hidden="true">
              {SIDES[side].map(([name, content]) => (
                <div className={`mk mk--${name}`} key={name}>{content}</div>
              ))}
            </motion.div>
          ))}
          <Orbit badges={list("journey:badges")} icons={BADGE_ICONS} progress={scrollYProgress} reduced={reduced} />
          <motion.header className="trail-head" style={reduced ? undefined : { y: titleY, scale: titleScale, rotate: titleRotate, opacity: titleOpacity, visibility: titleVisibility }}>
          <SearchIntro query={QUERY[i18n.resolvedLanguage] || QUERY.en} done={ready} onDone={open} reduced={reduced} />
            <div className="intro-reveal">
            
          <h2 className="split-title">
              {t("journey:title").split(/(?<=,)\s+/).map((line, i) => (
                <motion.span key={i} style={reduced ? undefined : { x: i % 2 ? lineRight : lineLeft }}>{line}</motion.span>
              ))}
            </h2>
          <p className="trail-lead">
              {t("journey:description").split(/\*(.+?)\*/).map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}
            </p>
            <span className="trail-arrow" aria-hidden="true">↓</span>
            </div>
          </motion.header>
        </div>
      </div>

      <div className="container site-container">
        <div className="trail" ref={trail}>
          <svg className="trail-svg" width={size.w} height={size.h} aria-hidden="true">
            <path className="trail-guide" d={size.d} />
            <path className="trail-ink" d={size.d} ref={ink} />
            {nodes.current.map((node, i) => (
              <circle key={i} className={`trail-node ${i < lit ? "is-lit" : ""}`} cx={node.x} cy={node.y} r="11" />
            ))}
            <g ref={spark}>
              <circle className="trail-halo" r="26" />
              <path className="trail-plane" d={PLANE} />
            </g>
          </svg>

          {entries.map((item, index) => (
            <article className={`trail-step ${index < lit ? "is-lit" : ""}`} key={`${item.title}-${index}`}>
              <span className="trail-year">{item.year}</span>
              <div className="trail-card">
                <span className="trail-type">
                  {item.type === "education" ? <GraduationCap size={14} /> : <Sparkles size={14} />} {labels[item.type]}
                </span>
                <h3>{item.title}</h3>
                {item.place && <small>{item.place}</small>}
                <p>{item.text}</p>
                {["lesson", "result"].map((key) => item[key] && (
                  <p key={key}><b>{t(`journey:${key}Label`)}:</b> {item[key]}</p>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}