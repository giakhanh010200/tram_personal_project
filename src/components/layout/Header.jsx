import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X, Send, ChevronDown } from "lucide-react";
import { LANGUAGES } from "../../config/languages";
import site from "../../data/site.json";
import "./Header/header.css";

export default function Header() {
  const { t, i18n } = useTranslation(["header", "common", "contact"]);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", purpose: "Work opportunity", message: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!contactOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event) => event.key === "Escape" && setContactOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [contactOpen]);

  const links = [
    ["about", t("header:about")],
    ["journey", t("header:journey")],
    ["work", t("header:work")],
    ["testimonials", t("header:testimonials")]
  ];

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitContact = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[Portfolio] ${form.purpose}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPurpose: ${form.purpose}\n\n${form.message}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="container site-container navbar navbar-expand-lg">
          <a className="navbar-brand brand-mark" href="#top" onClick={() => setOpen(false)}>{site.brand}</a>

          <button
            className="mobile-menu-toggle"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            <span /><span />
          </button>

          <div className={`header-menu ${open ? "is-open" : ""}`}>
            <div className="header-links">
              {links.map(([id, label]) => (
                <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
              ))}
            </div>

            <div className="header-actions">
              <div className="language-select-wrap">
                <select
                  className="language-select"
                  value={i18n.resolvedLanguage || i18n.language}
                  onChange={(event) => i18n.changeLanguage(event.target.value)}
                  aria-label={t("header:language")}
                >
                  {LANGUAGES.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.name}
                    </option>
                  ))}
                </select>

                <span className="language-select-arrow" aria-hidden="true">
                  <ChevronDown size={13} />
                </span>
              </div>
              <button className="header-cta" type="button" onClick={() => { setOpen(false); setContactOpen(true); }}>
                {t("contact:button")} <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {contactOpen && (
          <motion.div
            className="contact-modal-backdrop"
            role="presentation"
            onMouseDown={(event) => event.target === event.currentTarget && setContactOpen(false)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.section
              className="contact-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="contact-modal-topline">
                <span className="eyebrow">{t("contact:eyebrow")}</span>
                <button className="contact-close" type="button" onClick={() => setContactOpen(false)} aria-label={t("contact:close")}>
                  <X size={20} />
                </button>
              </div>

              <div className="contact-modal-intro">
                <h2 id="contact-modal-title">{t("contact:title")}</h2>
                <p>{t("contact:description")}</p>
              </div>

              <form className="contact-form" onSubmit={submitContact}>
                <div className="contact-form-row">
                  <label>
                    <span>{t("contact:name")}</span>
                    <input name="name" value={form.name} onChange={updateField} required autoComplete="name" />
                  </label>
                  <label>
                    <span>{t("contact:email")}</span>
                    <input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" />
                  </label>
                </div>
                <label>
                  <span>{t("contact:purpose")}</span>
                  <select name="purpose" value={form.purpose} onChange={updateField}>
                    <option value="Work opportunity">{t("contact:purposeOptions.work")}</option>
                    <option value="Project collaboration">{t("contact:purposeOptions.collaboration")}</option>
                    <option value="Academic connection">{t("contact:purposeOptions.academic")}</option>
                    <option value="Other">{t("contact:purposeOptions.other")}</option>
                  </select>
                </label>
                <label>
                  <span>{t("contact:message")}</span>
                  <textarea name="message" rows="4" value={form.message} onChange={updateField} required />
                </label>
                <button className="contact-submit" type="submit">
                  {t("contact:send")} <Send size={16} />
                </button>
                <p className="contact-form-note">{t("contact:note")}</p>
              </form>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
