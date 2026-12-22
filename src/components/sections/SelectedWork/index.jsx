import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import "./gallery.css";
import "./modal.css";

export default function SelectedWork() {
  const { t } = useTranslation("selectedWork");
  const rawProjects = t("projects", { returnObjects: true, defaultValue: [] });
  const projects = Array.isArray(rawProjects) ? rawProjects : [];
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const closeModal = () => setSelectedProject(null);

  const current = projects.findIndex((project) => project.title === selectedProject?.title);
  const step = (direction) => setSelectedProject(projects[(current + direction + projects.length) % projects.length]);
  const trackReading = (event) => {
    const el = event.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    el.parentElement.style.setProperty("--read", max > 0 ? el.scrollTop / max : 0);
  };

  const reel = useRef(null);
  const track = useRef(null);
  const reduced = useReducedMotion();
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: reel, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (value) => -value * distance);
  const wordX = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const pinned = distance > 0;

  // Chỉ ghim và trượt ngang trên màn hình lớn; điện thoại thì vuốt tay
  useEffect(() => {
    const query = window.matchMedia("(min-width: 992px)");
    const measure = () => {
      const row = track.current;
      setDistance(query.matches && !reduced ? Math.max(0, row.scrollWidth - row.parentElement.clientWidth) : 0);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(track.current);
    query.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      query.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, [reduced]);

  // Người dùng bàn phím: cuộn tới đúng dự án đang được focus
  const reveal = (event) => {
    if (!pinned || !event.target.matches(":focus-visible")) return;
    const card = event.target.closest(".reel-card");
    const offset = Math.min(distance, Math.max(0, card.offsetLeft - window.innerWidth * 0.2));
    track.current.parentElement.scrollLeft = 0;
    window.scrollTo({ top: reel.current.getBoundingClientRect().top + window.scrollY + offset });
  };

  return (
    <section className="work-section section-pad" id="work">
      <div className="reel" ref={reel} style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}>
        <div className={`reel-stage ${pinned ? "is-pinned" : ""}`}>
          <motion.span className="reel-word" style={{ x: pinned ? wordX : 0 }} aria-hidden="true">
            {t("eyebrow")} ✦ {t("eyebrow")}
          </motion.span>

          <div className="reel-viewport">
            <motion.div className="reel-track" ref={track} style={{ x: pinned ? x : 0 }}>
              <header className="reel-intro">
                <span className="eyebrow">{t("eyebrow")}</span>
                <h2>{t("title")}</h2>
                <p>{t("description")}</p>
                <span className="reel-arrow" aria-hidden="true">→</span>
              </header>

              {projects.map((project, index) => (
                <article className="reel-card" key={project.id || project.title}>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    onFocus={reveal}
                    aria-label={`${t("viewDetails", { defaultValue: "View project details" })}: ${project.title}`}
                  >
                    <span className="reel-cover">
                      {project.coverImage ? (
                        <img src={project.coverImage} alt={project.coverAlt || project.title} />
                      ) : (
                        <b aria-hidden="true">{String(index + 1).padStart(2, "0")}</b>
                      )}
                      <span className="reel-open">
                        {t("viewCaseStudy", { defaultValue: "View case study" })} <ArrowUpRight size={17} />
                      </span>
                    </span>
                    <span className="reel-meta">
                      <small>{project.category} · {project.period}</small>
                      <strong>{project.title}</strong>
                      <span>{project.outcome}</span>
                    </span>
                  </button>
                </article>
              ))}
            </motion.div>
          </div>

        </div>
      </div>

      {createPortal(
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-backdrop"
            role="presentation"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.section
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 90, scale: 0.85, rotate: -4 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 210, damping: 22 }}
            >
              <div className="project-modal-toolbar">
                {selectedProject.link ? (
                  <a
                    className="project-modal-link"
                    href={selectedProject.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t("visitProject", { defaultValue: "Visit project" })}
                    <ArrowUpRight size={16} />
                  </a>
                ) : (
                  <span className="project-modal-link is-disabled">
                    {t("projectLinkUnavailable", { defaultValue: "Project link coming soon" })}
                  </span>
                )}

                <button
                  type="button"
                  className="project-modal-close"
                  onClick={closeModal}
                  aria-label={t("close", { defaultValue: "Close" })}
                >
                  <X size={21} />
                </button>
              </div>

              <i className="project-modal-progress" aria-hidden="true" />

              {/* key: đổi dự án thì cuộn về đầu và chạy lại hiệu ứng */}
              <div className="project-modal-scroll" key={selectedProject.title} onScroll={trackReading}>
                <div className="project-modal-heading">
                  <span className="eyebrow">
                    {selectedProject.category} · {selectedProject.period}
                  </span>
                  <h2 id="project-modal-title">{selectedProject.title}</h2>
                  {selectedProject.role && <p className="project-modal-role">{selectedProject.role}</p>}
                  {selectedProject.outcome && <p className="project-modal-outcome">{selectedProject.outcome}</p>}
                </div>

                {["client", "team", "timeline"].some((key) => selectedProject[key]) && (
                  <dl className="project-modal-facts">
                    {["client", "team", "timeline"].map((key) => selectedProject[key] ? (
                      <div key={key}><dt>{t(key)}</dt><dd>{selectedProject[key]}</dd></div>
                    ) : null)}
                  </dl>
                )}

                {selectedProject.metrics?.some((metric) => metric.value) && (
                  <div className="project-modal-metrics">
                    {selectedProject.metrics.filter((metric) => metric.value).map((metric, index) => (
                      <p key={index}><strong>{metric.value}</strong>{metric.label}</p>
                    ))}
                  </div>
                )}

                {selectedProject.coverImage && (
                  <div className="project-modal-cover">
                    <img src={selectedProject.coverImage} alt={selectedProject.coverAlt || selectedProject.title} />
                  </div>
                )}

                <div className="project-modal-details">
                    {[["research", "challenge"], ["strategy"], ["planning", "objective"], ["execution"], ["management"], ["evaluation", "result"], ["lesson"]].map(([key, old]) => (selectedProject[key] || selectedProject[old]) ? (
                      <article className="project-detail-block" key={key}>
                        <h3>{t(key)}</h3>
                        <p>{selectedProject[key] || selectedProject[old]}</p>
                      </article>
                    ) : null)}
                </div>

                {selectedProject.blocks?.length > 0 && (
                  <div className="project-modal-content-blocks">
                    {selectedProject.blocks.map((block, index) => {
                      if (!block || typeof block !== "object") return null;

                      if (block.type === "image" && block.src) {
                        return (
                          <figure className={`project-content-image project-content-image--${block.layout || "wide"}`} key={`image-${index}`}>
                            <img
                              src={block.src}
                              alt={block.alt || selectedProject.title}
                              loading="lazy"
                            />
                            {block.caption && <figcaption>{block.caption}</figcaption>}
                          </figure>
                        );
                      }

                      if (block.type === "text" && block.value) {
                        return (
                          <p className="project-content-paragraph" key={`text-${index}`}>
                            {block.value}
                          </p>
                        );
                      }

                      if (block.type === "heading" && block.value) {
                        return <h3 className="project-content-heading" key={`heading-${index}`}>{block.value}</h3>;
                      }

                      return null;
                    })}
                  </div>
                )}

                {Array.isArray(selectedProject.tools) && selectedProject.tools.length > 0 && (
                  <div className="project-modal-tools">
                    <h3>{t("tools", { defaultValue: "Tools & platforms" })}</h3>
                    <div className="project-tool-tags">
                      {selectedProject.tools.map((tool) => <span key={tool}>{tool}</span>)}
                    </div>
                  </div>
                )}

                {projects.length > 1 && (
                  <nav className="project-modal-nav">
                    {[-1, 1].map((direction) => {
                      const next = projects[(current + direction + projects.length) % projects.length];
                      return (
                        <button type="button" key={direction} onClick={() => step(direction)}>
                          {direction < 0 && <ArrowLeft size={18} />}
                          <span>{next?.title}</span>
                          {direction > 0 && <ArrowRight size={18} />}
                        </button>
                      );
                    })}
                  </nav>
                )}
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </section>
  );
}