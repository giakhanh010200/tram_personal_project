import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

const REVEAL = ".value-list > *, .work-card, .why-grid article, .testimonial-grid blockquote, .testimonial-empty, .education-journey-content, .about-story > *";
const GLOW = ".value-list > *, .why-grid article, .testimonial-grid blockquote, .education-journey-content";

export default function ScrollEffects() {
  const bar = useRef(null);
  const { i18n } = useTranslation();

  // Chạy lại khi đổi ngôn ngữ vì một số thẻ được render mới.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.dataset.fx = "in";
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(REVEAL).forEach((el) => {
      if (el.dataset.fx === "in") return;
      el.dataset.fx = "out";
      el.style.setProperty("--d", `${([...el.parentNode.children].indexOf(el) % 4) * 0.12}s`);
      observer.observe(el);
    });
    document.querySelectorAll(GLOW).forEach((el) => (el.dataset.glow = ""));
    return () => observer.disconnect();
  }, [i18n.resolvedLanguage]);

  useEffect(() => {
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.toggleAttribute("data-offscreen", !e.isIntersecting));
    }, { rootMargin: "150px" });
    document.querySelectorAll("section, footer").forEach((el) => watcher.observe(el));
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onMove = (event) => {
      const card = event.target.closest?.("[data-glow]");
      if (!card) return;
      const box = card.getBoundingClientRect();
      const y = event.clientY - box.top;
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.setProperty("--rx", `${(0.5 - y / box.height) * 6}deg`);
    };
    const onOut = (event) => {
      const card = event.target.closest?.("[data-glow]");
      if (card && !card.contains(event.relatedTarget)) card.style.removeProperty("--rx");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onOut);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);

  return <div className="fx-progress" ref={bar} aria-hidden="true" />;
}
