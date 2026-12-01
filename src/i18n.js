import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import vi_common from "./locales/vi/common.json";
import vi_header from "./locales/vi/header.json";
import vi_contact from "./locales/vi/contact.json";
import vi_hero from "./locales/vi/hero.json";
import vi_about from "./locales/vi/about.json";
import vi_journey from "./locales/vi/journey.json";
import vi_beyondMyProfile from "./locales/vi/beyondMyProfile.json";
import vi_selectedWork from "./locales/vi/selectedWork.json";
import vi_whyMe from "./locales/vi/whyMe.json";
import vi_testimonials from "./locales/vi/testimonials.json";
import vi_footer from "./locales/vi/footer.json";

import en_common from "./locales/en/common.json";
import en_header from "./locales/en/header.json";
import en_contact from "./locales/en/contact.json";
import en_hero from "./locales/en/hero.json";
import en_about from "./locales/en/about.json";
import en_journey from "./locales/en/journey.json";
import en_beyondMyProfile from "./locales/en/beyondMyProfile.json";
import en_selectedWork from "./locales/en/selectedWork.json";
import en_whyMe from "./locales/en/whyMe.json";
import en_testimonials from "./locales/en/testimonials.json";
import en_footer from "./locales/en/footer.json";

const resources = {
  vi: {
    common: vi_common,
    header: vi_header,
    contact: vi_contact,
    hero: vi_hero,
    about: vi_about,
    journey: vi_journey,
    beyondMyProfile: vi_beyondMyProfile,
    selectedWork: vi_selectedWork,
    whyMe: vi_whyMe,
    testimonials: vi_testimonials,
    footer: vi_footer
  },
  en: {
    common: en_common,
    header: en_header,
    contact: en_contact,
    hero: en_hero,
    about: en_about,
    journey: en_journey,
    beyondMyProfile: en_beyondMyProfile,
    selectedWork: en_selectedWork,
    whyMe: en_whyMe,
    testimonials: en_testimonials,
    footer: en_footer
  }
};

const namespaces = [
  "common", "header", "contact", "hero", "about", "journey",
  "beyondMyProfile", "selectedWork", "whyMe", "testimonials", "footer"
];

i18n.use(initReactI18next).init({
  resources,
  lng: "vi",
  fallbackLng: "en",
  supportedLngs: ["vi", "en"],
  ns: namespaces,
  defaultNS: "common",
  fallbackNS: "common",
  interpolation: { escapeValue: false },
  returnNull: false
});

export default i18n;
