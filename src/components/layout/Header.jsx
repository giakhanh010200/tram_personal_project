import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X, Send, ChevronDown, Mail, Phone, MapPin } from "lucide-react";
import { LANGUAGES } from "../../config/languages";
import site from "../../data/site.json";
import logo from "../../assets/images/logo-ldp.png";
import "./Header/header.css";
import "./Header/contact.css";

export default function Header() {
  const { t, i18n } = useTranslation(["header", "common", "contact"]);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [copied, setCopied] = useState("");
  const [form, setForm] = useState({ name: "", email: "", purpose: "Work opportunity", message: "" });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const openContact = () => setContactOpen(true);
    window.addEventListener("open-contact", openContact);
    return () => window.removeEventListener("open-contact", openContact);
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

  const copyValue = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      setTimeout(() => setCopied(""), 1800);
    } catch {
      setCopied("");
    }
  };

  // chỉ hiện những kênh đã điền trong site.json
  const channels = [
    { key: "email", Icon: Mail, value: site.email, href: `mailto:${site.email}` },
    site.phone && { key: "phone", Icon: Phone, value: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
    site.location && { key: "location", Icon: MapPin, value: site.location }
  ].filter(Boolean);

  const PURPOSES = [
    ["Work opportunity", "work"],
    ["Project collaboration", "collaboration"],
    ["Academic connection", "academic"],
    ["Other", "other"]
  ];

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
          <a className="navbar-brand brand-mark" href="#top" onClick={() => setOpen(false)}>
            <img src={logo} alt={site.brand} />
          </a>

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
              initial={{ opacity: 0, y: 60, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 230, damping: 24 }}
            >
              <aside className="contact-aside">
                <span className="eyebrow">{t("contact:eyebrow")}</span>
                <h2 id="contact-modal-title">{t("contact:title")}</h2>
                <p><b>{site.name}</b></p>
                <p>{t("contact:description")}</p>
                {t("contact:availability") && (
                  <p className="contact-status"><i />{t("contact:availability")}</p>
                )}

                <ul className="contact-channels">
                  {channels.map(({ key, Icon, value, href }) => (
                    <li key={key}>
                      <span className="channel-icon"><Icon size={18} /></span>
                      <div>
                        <small>{t(`contact:channels.${key}`)}</small>
                        {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                      </div>
                      {key !== "location" && (
                        <button type="button" onClick={() => copyValue(key, value)}>
                          {copied === key ? t("contact:copied") : t("contact:copyEmail")}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>

                <div className="contact-socials">
                  <small>{t("contact:followMe")}</small>
                  <div>
                    {site.socials.map((item) => (
                      <a key={item.label} href={item.url} target="_blank" rel="noreferrer">{item.label}{item.label === "Behance" && ` · ${t("contact:behanceNote")}`} <ArrowUpRight size={13} /></a>
                    ))}
                  </div>
                </div>
                <i className="contact-plane" aria-hidden="true" />
              </aside>

              <div className="contact-main">
                <button className="contact-close" type="button" onClick={() => setContactOpen(false)} aria-label={t("contact:close")}>
                  <X size={20} />
                </button>
                <form className="contact-form" onSubmit={submitContact}>
                  <div className="contact-form-row">
                    <label>
                      <span>{t("contact:name")}</span>
                      <input name="name" value={form.name} onChange={updateField} required autoComplete="name" autoFocus />
                    </label>
                    <label>
                      <span>{t("contact:email")}</span>
                      <input name="email" type="email" value={form.email} onChange={updateField} required autoComplete="email" />
                    </label>
                  </div>
                  <fieldset className="contact-purpose">
                    <legend>{t("contact:purpose")}</legend>
                    {PURPOSES.map(([value, key]) => (
                      <button
                        key={value}
                        type="button"
                        className={form.purpose === value ? "is-active" : ""}
                        aria-pressed={form.purpose === value}
                        onClick={() => setForm((current) => ({ ...current, purpose: value }))}
                      >
                        {t(`contact:purposeOptions.${key}`)}
                      </button>
                    ))}
                  </fieldset>
                  <label>
                    <span>{t("contact:message")}</span>
                    <textarea name="message" rows="5" value={form.message} onChange={updateField} required />
                  </label>
                  <button className="contact-submit" type="submit">
                    {t("contact:send")} <Send size={16} />
                  </button>
                  <p className="contact-form-note">{t("contact:note")}</p>
                </form>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}