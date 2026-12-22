import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useReducedMotion } from "motion/react";
import Button from "../../common/Button";
import site from "../../../data/site.json";
import bulbIcon from "../../../assets/icons/bulb.webp";
import cameraIcon from "../../../assets/icons/camera.webp";
import chartIcon from "../../../assets/icons/chart.webp";
import chatIcon from "../../../assets/icons/chat-bubble.webp";
import megaphoneIcon from "../../../assets/icons/megaphone.webp";
import targetIcon from "../../../assets/icons/target.webp";
import sparkleIcon from "../../../assets/icons/sparkle.webp";
import heartSvg from "../../../assets/icons/heart-regular-full.svg";
import planeSvg from "../../../assets/icons/paper-plane-regular-full.svg";
import starSvg from "../../../assets/icons/star-regular-full.svg";
import starSolidSvg from "../../../assets/icons/star-solid-full.svg";
import personImg from "../../../assets/images/hero-person.webp";
import pandaImg from "../../../assets/images/hero-panda.webp";
import RevealFigure from "./RevealFigure";
import "./section.css";
import "./reveal.css";

// [ký hiệu, trái %, trên %, cỡ px, thời gian s, độ sâu khi rê chuột]
const FLYERS = [
  [megaphoneIcon, 83, 18, 96, 8, 36], [bulbIcon, 11, 60, 86, 9, 42], [targetIcon, 12, 20, 80, 7, 28],
  [cameraIcon, 79, 70, 88, 8, 32], [chatIcon, 4, 40, 66, 8, 24], [chartIcon, 89, 47, 74, 7, 22],
  [sparkleIcon, 24, 10, 46, 5, 14], [heartSvg, 73, 9, 40, 6, 18, "var(--rose)"],
  [starSolidSvg, 25, 83, 32, 5, 16, "#e8b85c"], [starSvg, 66, 85, 36, 6, 12, "var(--wine)"]
];

const reducedMotionQuery = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// SVG được dùng làm mặt nạ để tô theo màu của trang
function Glyph({ src, color }) {
  const mask = `url("${src}") center / contain no-repeat`;
  return <em style={{ display: "block", width: "1em", height: "1em", background: color, WebkitMask: mask, mask }} />;
}

export default function Hero() {
  const { t } = useTranslation(["hero", "common"]);
  const [touch, setTouch] = useState(false);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    if (reducedMotionQuery()) return undefined;
    const root = document.getElementById("top");
    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        root.style.setProperty("--px", (event.clientX / window.innerWidth - 0.5).toFixed(3));
        root.style.setProperty("--py", (event.clientY / window.innerHeight - 0.5).toFixed(3));
      });
    };
    window.addEventListener("pointermove", onMove);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("pointermove", onMove); };
  }, []);

  const [ghost, solid] = t("marquee", { returnObjects: true, defaultValue: ["", ""] });
  const headline = [t("headlineLine1"), t("headlineLine2"), t("headlineLine3")].join(" ");

  return (
    <section className="hero-section hero-section--centered hero-reveal" id="top">
      <div className="reveal-bg" aria-hidden="true">
        <b className="reveal-blob reveal-blob--1" />
        <b className="reveal-blob reveal-blob--2" />
        <b className="reveal-blob reveal-blob--3" />
        <i className="reveal-warm" />
        <i className="reveal-rays" />
        <i className="reveal-ring" />
      </div>

      <div className="hero-flyers" aria-hidden="true">
        {FLYERS.map(([icon, x, y, size, time, depth, color], i) => (
          <span key={i} style={{ left: `${x}%`, top: `${y}%`, fontSize: size, "--depth": `${depth}px` }}>
            <i style={{ animationDuration: `${time}s`, animationDelay: `-${i * 0.7}s` }}>
              {color ? <Glyph src={icon} color={color} /> : <img src={icon} alt="" draggable="false" style={{ display: "block", width: "1em", height: "1em", objectFit: "contain" }} />}
            </i>
          </span>
        ))}
        <b className="hero-plane">
          <Glyph src={planeSvg} color="var(--wine)" />
        </b>
      </div>

      <h1 className="sr-only">{headline}</h1>
      <div className="reveal-marquees" aria-hidden="true">
        <div className="reveal-row reveal-row--ghost">{[0, 1, 2, 3].map((i) => <span key={i}>{ghost}</span>)}</div>
        <div className="reveal-row reveal-row--solid">{[0, 1, 2, 3].map((i) => <span key={i}>{solid}</span>)}</div>
      </div>

      <RevealFigure front={personImg} back={pandaImg} alt={t("figureAlt")} onTouchMode={setTouch} reduced={reduced} />

      <div className="reveal-ui">
        <div className="reveal-actions">
          <Button href="#work">{t("common:exploreWork")}</Button>
          <Button href={site.resumeUrl} variant="text" download>
            {t("downloadCv")}
          </Button>
          <Button href="#testimonials" variant="text">{t("workStyle")}</Button>
        </div>
        <p className="reveal-hint"><i />{t(touch ? "hintTouch" : "hint")}</p>
      </div>
    </section>
  );
}