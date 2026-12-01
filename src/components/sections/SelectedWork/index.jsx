import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { createPortal } from "react-dom";
import { ArrowUpRight, X } from "lucide-react";
import SectionHeading from "../../common/SectionHeading";
import "./section.css";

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

  return (
    <section className="work-section section-pad" id="work">
      <div className="container site-container">
        <SectionHeading
          eyebrow={t("eyebrow")}
          title={t("title")}
          description={t("description")}
        />

        <div className="work-grid">
          {projects.map((project, index) => (
            <motion.article
              className={`work-card work-card--${index + 1}`}
              key={project.id || project.title}
              whileHover={{ y: -5 }}
              transition={{ duration: 0.25 }}
            >
              <button
                type="button"
                className="work-card-trigger"
                onClick={() => setSelectedProject(project)}
                aria-label={`${t("viewDetails", { defaultValue: "View project details" })}: ${project.title}`}
              >
                <div className="work-cover">
                  {project.coverImage ? (
                    <img src={project.coverImage} alt={project.coverAlt || project.title} />
                  ) : (
                    <span>PROJECT VISUAL {index + 1}</span>
                  )}
                  <span className="work-open-indicator">
                    {t("viewCaseStudy", { defaultValue: "View case study" })} <ArrowUpRight size={17} />
                  </span>
                </div>
                <div className="work-meta">
                  <span>{project.category} · {project.period}</span>
                  <h3>{project.title}</h3>
                  <p>{project.outcome}</p>
                  <small>{project.role}</small>
                </div>
              </button>
            </motion.article>
          ))}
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
              initial={{ opacity: 0, y: 35, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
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

              <div className="project-modal-scroll">
                <div className="project-modal-heading">
                  <span className="eyebrow">
                    {selectedProject.category} · {selectedProject.period}
                  </span>
                  <h2 id="project-modal-title">{selectedProject.title}</h2>
                  {selectedProject.role && <p className="project-modal-role">{selectedProject.role}</p>}
                  {selectedProject.outcome && <p className="project-modal-outcome">{selectedProject.outcome}</p>}
                </div>

                {selectedProject.coverImage && (
                  <div className="project-modal-cover">
                    <img src={selectedProject.coverImage} alt={selectedProject.coverAlt || selectedProject.title} />
                  </div>
                )}

                {Array.isArray(selectedProject.blocks) && selectedProject.blocks.length > 0 ? (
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
                ) : (
                  <div className="project-modal-details">
                    {[
                      ["challenge", t("challenge", { defaultValue: "The challenge" })],
                      ["objective", t("objective", { defaultValue: "Objective" })],
                      ["strategy", t("strategy", { defaultValue: "Strategy" })],
                      ["execution", t("execution", { defaultValue: "Execution" })],
                      ["result", t("result", { defaultValue: "Result" })]
                    ].map(([key, label]) => selectedProject[key] ? (
                      <article className="project-detail-block" key={key}>
                        <h3>{label}</h3>
                        <p>{selectedProject[key]}</p>
                      </article>
                    ) : null)}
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
