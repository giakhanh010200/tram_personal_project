import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { Quote, Sparkles } from "lucide-react";
import "./section.css";

export default function Testimonials() {
  const { t } = useTranslation("testimonials");
  const rawItems = t("items", { returnObjects: true, defaultValue: [] });
  const items = Array.isArray(rawItems) ? rawItems : [];

  return (
    <section className="testimonials-section section-pad" id="testimonials">
      <div className="testimonial-glow testimonial-glow--one" />
      <div className="testimonial-glow testimonial-glow--two" />
      <div className="container site-container testimonial-inner">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: .3 }}
          transition={{ duration: .7 }}
        >
          <span className="eyebrow">{t("eyebrow")}</span>
          <h2>{t("title")}</h2>
        </motion.div>

        {items.length > 0 ? (
          <div className="testimonial-grid">
            {items.map((item, index) => (
              <motion.blockquote
                key={`${item.name}-${index}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: .25 }}
                transition={{ duration: .6, delay: index * .1 }}
              >
                <Quote className="testimonial-quote-icon" size={28} />
                <p>“{item.quote}”</p>
                <footer><b>{item.name}</b><span>{item.role}</span></footer>
              </motion.blockquote>
            ))}
          </div>
        ) : (
          <motion.div className="testimonial-empty"
            initial={{ opacity: 0, scale: .96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: .3 }}
          >
            <Sparkles size={22} />
            <p>{t("empty")}</p>
          </motion.div>
        )}
        <div className="testimonial-signoff">{t("signoff")}</div>
      </div>
    </section>
  );
}
