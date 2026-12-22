import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Button from "../../common/Button";
import site from "../../../data/site.json";
import planeSvg from "../../../assets/icons/paper-plane-regular-full.svg";
import heartSvg from "../../../assets/icons/heart-regular-full.svg";
import starSolidSvg from "../../../assets/icons/star-solid-full.svg";
import sparkleIcon from "../../../assets/icons/sparkle.webp";
import chatIcon from "../../../assets/icons/chat-bubble.webp";
import "./section.css";

const NOTE_COLORS = ["#f6d5d0", "#cfe0ef", "#fbe9b7", "#f3dcea"];
const TILTS = [-4, 3, -2, 5];

// [icon, màu (nếu là svg), trái %, cỡ px, thời gian bay s, độ trễ s]
const REACTIONS = [
  [heartSvg, "var(--rose)", 6, 38, 11, 0], [chatIcon, null, 16, 58, 14, 3], [starSolidSvg, "#e8b85c", 27, 32, 10, 6],
  [heartSvg, "var(--wine)", 38, 44, 13, 1], [sparkleIcon, null, 49, 46, 12, 8], [heartSvg, "var(--rose)", 58, 30, 9, 4],
  [chatIcon, null, 68, 52, 15, 2], [starSolidSvg, "#e8b85c", 78, 40, 11, 7], [heartSvg, "var(--wine)", 87, 50, 13, 5],
  [sparkleIcon, null, 94, 36, 10, 9]
];

// Một biểu tượng bay lên; bấm vào thì vỡ thành tia sáng rồi bay lại từ đầu
function Reaction({ icon, color, x, size, time, delay }) {
  const [pop, setPop] = useState(false);
  const [round, setRound] = useState(0);
  const burst = () => {
    if (pop) return;
    setPop(true);
    setTimeout(() => { setPop(false); setRound((n) => n + 1); }, 700);
  };
  const mask = `url("${icon}") center / contain no-repeat`;
  return (
    <button
      type="button"
      key={round}
      className={`reaction ${pop ? "is-pop" : ""}`}
      style={{ left: `${x}%`, width: size, height: size, animationDuration: `${time}s`, animationDelay: round ? "0s" : `-${delay}s` }}
      onClick={burst}
      tabIndex={-1}
      aria-hidden="true"
    >
      <span className="reaction-icon">
        {color ? <em style={{ background: color, WebkitMask: mask, mask }} /> : <img src={icon} alt="" draggable="false" />}
      </span>
      {pop && Array.from({ length: 8 }, (_, i) => <s key={i} style={{ "--a": `${i * 45}deg` }} />)}
    </button>
  );
}

export default function Testimonials() {
  const { t } = useTranslation("testimonials");
  const raw = t("items", { returnObjects: true, defaultValue: [] });
  const items = Array.isArray(raw) ? raw : [];
  const reduced = useReducedMotion();
  const section = useRef(null);

  // Gió thổi theo con trỏ: các tờ giấy đung đưa về phía chuột
  useEffect(() => {
    if (reduced) return undefined;
    const root = section.current;
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => root.style.setProperty("--wind", (event.clientX / window.innerWidth - 0.5).toFixed(3)));
    };
    window.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", onMove); };
  }, [reduced]);

  const list = items.length ? items : [null, null, null];
  const rows = [];
  for (let i = 0; i < list.length; i += 4) rows.push(list.slice(i, i + 4));

  // Cảnh phong thư: máy bay đáp xuống, rồi lá thư trồi lên
  const scene = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: scene, offset: ["start end", "end 0.65"] });
  const planeX = useTransform(p, [0, 0.55], ["-38vw", "0vw"]);
  const planeY = useTransform(p, [0, 0.55, 0.7], ["-60vh", "-130px", "70px"]);
  const planeRotate = useTransform(p, [0, 0.55, 0.7], [-25, 20, 135]);
  const planeScale = useTransform(p, [0.55, 0.72], [1, 0.45]);
  const planeOpacity = useTransform(p, [0.66, 0.74], [1, 0]);
  const letterY = useTransform(p, [0.72, 1], ["175px", "-200px"]);

  return (
    <section className="testimonials-section section-pad" id="testimonials" ref={section}>
      {!reduced && (
        <div className="reaction-rain">
          {REACTIONS.map(([icon, color, x, size, time, delay], i) => (
            <Reaction key={i} icon={icon} color={color} x={x} size={size} time={time} delay={delay} />
          ))}
        </div>
      )}
      <div className="container site-container">
        <header className="note-head">
          <span className="eyebrow">{t("eyebrow")}</span>
          <h2>{t("title")}</h2>
        </header>

        {rows.map((row, r) => (
          <div className="note-line" key={r}>
            <svg className="note-rope" viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 6 Q 500 74 1000 6" />
            </svg>
            {row.map((item, index) => {
              const f = row.length > 1 ? index / (row.length - 1) : 0.5;
              const n = r * 4 + index;
              return (
                <div className="note-hang" key={n} style={{ marginTop: 4 + 58 * f * (1 - f) * 1.9, "--d": `${(n * 0.7) % 3}s` }}>
                  <i className="pin" />
                  <motion.figure
                    className={`note ${item ? "" : "note--ghost"}`}
                    style={{ "--c": NOTE_COLORS[n % 4], rotate: `${TILTS[n % 4]}deg` }}
                    initial={reduced ? false : { opacity: 0, y: -80, scale: 1.2 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ type: "spring", stiffness: 170, damping: 15, delay: index * 0.12 }}
                  >
                    {item ? (
                      <>
                        {item.rating > 0 && <span className="note-stars" aria-label={`${item.rating}/5`}>{"★".repeat(Math.min(5, Math.round(item.rating)))}{"☆".repeat(Math.max(0, 5 - Math.round(item.rating)))}</span>}
                        <blockquote>{item.quote}</blockquote>
                        {item.criteria?.length > 0 && <p className="note-tags">{item.criteria.map((c) => <span key={c}>{c}</span>)}</p>}
                        <figcaption><b>{item.name}</b><span>{item.role}</span></figcaption>
                      </>
                    ) : n === 0 ? (
                      <p>{t("empty")}</p>
                    ) : (
                      <><i /><i /><i /></>
                    )}
                  </motion.figure>
                </div>
              );
            })}
          </div>
        ))}

        <div className="envelope-scene" ref={scene}>
          <motion.span className="env-plane" style={reduced ? undefined : { x: planeX, y: planeY, rotate: planeRotate, scale: planeScale, opacity: planeOpacity }} aria-hidden="true">
            <em style={{ WebkitMask: `url("${planeSvg}") center / contain no-repeat`, mask: `url("${planeSvg}") center / contain no-repeat` }} />
          </motion.span>

          <div className="envelope">
            <i className="env-back" />
            <i className="env-flap" />
            <div className="env-slot">
              <motion.div className="env-letter" style={reduced ? { y: "-200px" } : { y: letterY }}>
                <small>{t("thanks")}</small>
                <strong>{t("ctaTitle")}</strong>
                <Button href={`mailto:${site.email}`}>{t("cta")}</Button>
              </motion.div>
            </div>
            <i className="env-front" />
          </div>
          <p className="env-signoff">{t("signoff")}</p>
        </div>
      </div>
    </section>
  );
}