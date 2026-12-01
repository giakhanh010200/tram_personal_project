import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { GraduationCap, Sparkles } from "lucide-react";
import "./section.css";

export default function EducationJourney() {
  const { t } = useTranslation(["journey", "beyondMyProfile"]);
  const rawItems = t("journey:items", { returnObjects: true, defaultValue: [] });
  const timelineItems = Array.isArray(rawItems) ? rawItems : [];
  const rawTabs = t("beyondMyProfile:tabs", { returnObjects: true, defaultValue: [] });
  const tabs = Array.isArray(rawTabs) ? rawTabs : [];
  const education = tabs.find((tab) => /education/i.test(tab.label || ""))?.items || [];

  const entries = useMemo(() => {
    const educationEntries = Array.isArray(education) ? education.map((item) => ({
      year: item.period, title: item.title, text: item.description, place: item.place, type: "education"
    })) : [];
    const journeyEntries = timelineItems.map((item) => ({
      year: item.year, title: item.title, text: item.text, type: "journey"
    }));
    return [...educationEntries, ...journeyEntries];
  }, [education, timelineItems]);

  return (
    <section className="education-journey-section section-pad" id="journey">
      <div className="journey-ambient journey-ambient--a" />
      <div className="journey-ambient journey-ambient--b" />
      <div className="container site-container">
        <motion.div
          className="education-journey-intro"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .25 }}
          transition={{ duration: .85 }}
        >
          <span className="eyebrow">{t("journey:eyebrow")}</span>
          <h2>{t("journey:title")}</h2>
          <p>{t("journey:description")}</p>
          <div className="education-journey-stamp"><GraduationCap size={19} /><span>LEARN · BUILD · EVOLVE</span></div>
        </motion.div>

        <div className="education-journey-timeline">
          {entries.map((item, index) => (
            <motion.article
              className="education-journey-item"
              key={`${item.year}-${item.title}-${index}`}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: .2 }}
              transition={{ duration: .7, delay: index * .08 }}
            >
              <span className="education-journey-year">{item.year}</span>
              <div className="education-journey-node"><i /></div>
              <div className="education-journey-content">
                <span className="education-journey-type">
                  {item.type === "education" ? <><GraduationCap size={13} /> EDUCATION</> : <><Sparkles size={13} /> EXPERIENCE & GROWTH</>}
                </span>
                <h3>{item.title}</h3>
                {item.place && <span className="education-journey-place">{item.place}</span>}
                <p>{item.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
