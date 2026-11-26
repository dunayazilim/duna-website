/* eslint-disable @next/next/no-img-element */
"use client";

import LinkedInLink from "./LinkedInLink";
import SiteFooter from "./SiteFooter";
import { useEffect, useState } from "react";

const texts = {
  tr: {
    contact: "İletişim",
    notFound: "Bulunamadı",
  },
  en: {
    contact: "Contact",
    notFound: "Not Found",
  },
};

export default function NotFound() {
  const [lang, setLang] = useState<"tr" | "en">("en");
  const [contactOpen, setContactOpen] = useState(false);
  const t = texts[lang];

  useEffect(() => {
    if (contactOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
    return () => document.body.classList.remove("no-scroll");
  }, [contactOpen]);

  return (
    <>
      <header className="site-header">
        <nav className="site-nav" />
        <div className="site-actions">
          <button
            className="contact-button"
            onClick={() => setContactOpen(true)}
          >
            {t.contact}
          </button>
          <LinkedInLink />
          <div className="lang-switcher">
            <button
              onClick={() => setLang("en")}
              className={lang === "en" ? "lang-active" : ""}
            >
              EN
            </button>
            <span>/</span>
            <button
              onClick={() => setLang("tr")}
              className={lang === "tr" ? "lang-active" : ""}
            >
              TR
            </button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <a href="/" style={{ display: "contents" }}>
            <img
              src="/Logo.png"
              alt="Duna Yazılım Danışmanlık Logo"
              className="main-logo"
            />
          </a>
          <p className="not-found-text">{t.notFound}</p>
        </section>
      </main>

      <SiteFooter />

      {contactOpen && (
        <div className="contact-overlay" onClick={() => setContactOpen(false)}>
          <div
            className="contact-popup"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src="https://calendar.google.com/calendar/appointments/schedules/AcZssZ3RQUrTEXdZy6rbzoR9KlpC6HBNIanWL9hMD4vdY7wvuAb2wJ5jQdq5X07hnCaoIB-ILBaa8ZGF?gv=true"
              className="contact-calendar"
              title="Schedule a meeting"
            />
          </div>
        </div>
      )}
    </>
  );
}
