/* eslint-disable @next/next/no-img-element */
"use client";

import LinkedInLink from "./LinkedInLink";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getApps, initializeApp } from "firebase/app";
import { useEffect, useState } from "react";

const firebaseConfig = {
  apiKey: "AIzaSyB77qPy_rqeP_UWaK9ssz11Kg69D8KyY44",
  authDomain: "duna-website.firebaseapp.com",
  projectId: "duna-website",
  storageBucket: "duna-website.firebasestorage.app",
  messagingSenderId: "965661187474",
  appId: "1:965661187474:web:76dd17b2ccaabbd8bb754b",
  measurementId: "G-BDY66DFHQ1",
};

function getFirebaseApp() {
  return getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
}

type AppItem = {
  name: string;
  tagline: string;
  body: string;
  platform: string;
  href: string;
  linkLabel: string;
  playHref?: string;
  icon: string;
};

/* Add an app: drop one entry into each language array below.
   `icon` is optional — set it to a path in /public (e.g. "/viewmet-icon.png").
   `playHref` is optional — a Google Play link shown next to the main link. */
const apps: Record<"tr" | "en", AppItem[]> = {
  tr: [
    {
      name: "ViewMET",
      tagline: "Metropolitan Museum koleksiyonu cebinizde",
      body: "Metropolitan Sanat Müzesi'nin tüm kataloğunu keşfetmek için bir iOS ve Android uygulaması: yüksek çözünürlüklü 400.000'den fazla eser, küratör notları, departmana göre gezinme, sanatçı, dönem, teknik ve kültüre göre arama, kendi kaydettiğiniz koleksiyonlar.",
      platform: "iOS · Android",
      href: "https://apps.apple.com/us/app/viewmet-metropolitan-museum/id6761077023",
      linkLabel: "App Store",
      playHref: "https://play.google.com/store/apps/details?id=com.duna.viewmet",
      icon: "/viewmet_icon.png",
    },
    {
      name: "Scribble",
      tagline: "Fotoğraflara çizin, arkadaşlarınızın ana ekranına gönderin",
      body: "Fotoğrafların üzerine çizip arkadaşlarınıza göndermek için bir iOS uygulaması: bir fotoğraf çekin ya da galeriden seçin, kalem, keçeli kalem ve şekillerle üzerine çizin, tek dokunuşla gönderin. Çiziminiz, uygulamayı açmaya gerek kalmadan arkadaşlarınızın ana ekranındaki widget'ta belirir. Günlük serilerle alışkanlığa dönüşür; size yalnızca arkadaşlarınız çizim gönderebilir.",
      platform: "iOS",
      href: "https://heyscribble.com",
      linkLabel: "heyscribble.com",
      icon: "/scribble_icon.png",
    },
    {
      name: "Hound",
      tagline: "Köpeğinize özel günlük davranış planı",
      body: "Köpeğiniz hakkındaki birkaç soruyu gün gün ilerleyen bir davranış planına dönüştüren bir iOS uygulaması: ayrılık kaygısı, havlama, eşyalara zarar verme, tasmayı çekme, tepkisellik ve fazla kilo için. Yerleşik duyarsızlaştırma ve karşı koşullandırma protokollerine dayanır; günde yaklaşık on dakikalık tek bir egzersiz, ilerlemeniz de adım adım takip edilir.",
      platform: "iOS",
      href: "https://houndapp.xyz",
      linkLabel: "houndapp.xyz",
      icon: "/hound_icon.png",
    },
    {
      name: "Şehirli",
      tagline: "Mahallenizde doğrulanan olaylar",
      body: "İnsanların gördüğü olayları canlı haritaya taşıyan bir iOS ve Android uygulaması: kaza, yangın, sel, deprem ve daha fazlası. Aynı olayı ikinci bir kişi doğruladığında, yalnızca o bölgeyi seçenlere uyarı gider. AFAD'ın resmi deprem verileri de haritada; bildiren kişinin kimliği görünmez.",
      platform: "iOS · Android",
      href: "https://sehirli.app",
      linkLabel: "sehirli.app",
      icon: "/sehirli_icon.png",
    },
  ],
  en: [
    {
      name: "ViewMET",
      tagline: "The Met's collection, in your pocket",
      body: "An iOS and Android app for exploring the Metropolitan Museum of Art's full catalog — 400,000+ works in high resolution, with curator notes, browsing by department, search by artist, period, medium, or culture, and collections you save yourself.",
      platform: "iOS · Android",
      href: "https://apps.apple.com/us/app/viewmet-metropolitan-museum/id6761077023",
      linkLabel: "App Store",
      playHref: "https://play.google.com/store/apps/details?id=com.duna.viewmet",
      icon: "/viewmet_icon.png",
    },
    {
      name: "Scribble",
      tagline: "Doodle on photos, straight to your friends' Home Screens",
      body: "An iOS app for drawing on photos and sending them to friends — snap or pick a photo, scribble on it with pens, markers, and shapes, and send it in a tap. It shows up right on their Home Screen widget, no need to open the app. Daily streaks keep it going, and only friends can send you scribbles.",
      platform: "iOS",
      href: "https://heyscribble.com",
      linkLabel: "heyscribble.com",
      icon: "/scribble_icon.png",
    },
    {
      name: "Hound",
      tagline: "A daily behavior plan built for your dog",
      body: "An iOS app that turns a few questions about your dog into a day-by-day behavior plan — for separation anxiety, barking, destruction, pulling on the lead, reactivity, and extra weight. Built on established desensitization and counter-conditioning protocols, with one short exercise a day and your progress tracked as you go.",
      platform: "iOS",
      href: "https://houndapp.xyz",
      linkLabel: "houndapp.xyz",
      icon: "/hound_icon.png",
    },
    {
      name: "Şehirli",
      tagline: "Verified incidents in your neighborhood",
      body: "An iOS and Android app that puts what people see on a live map — accidents, fires, floods, earthquakes, and more, across Turkey. When a second person confirms an incident, an alert goes only to people who chose that area. Official AFAD earthquake data is on the map too, and whoever reports stays anonymous.",
      platform: "iOS · Android",
      href: "https://sehirli.app",
      linkLabel: "sehirli.app",
      icon: "/sehirli_icon.png",
    },
  ],
};

const texts = {
  tr: {
    contact: "İletişim",
    footer: "© 2026, Duna Yazılım",
    cookieNotice: "Bu site analitik için çerez kullanmaktadır.",
    cookieAccept: "Kabul Et",
    cookieReject: "Reddet",
    hero: "Biz bir uygulama stüdyosuyuz. iOS ve Android için kendi uygulamalarımızı tasarlıyor, geliştiriyor ve yayınlıyoruz.",
    nav: {
      apps: "Uygulamalar",
    },
    apps: {
      label: "Uygulamalarımız",
      intro: "Kendi adımıza tasarlayıp geliştirdiğimiz ve mağazalarda yayınladığımız uygulamalar.",
    },
    about: {
      label: "Hakkımızda",
      body: "Duna Yazılım, Budapeşte ve İstanbul merkezli bir uygulama stüdyosudur. Kendi uygulamalarımızı tasarlayıp geliştiriyor ve kendi adımızla yayınlıyoruz — tasarım, geliştirme ve lansman uçtan uca bizde.\n\nKendi uygulamalarımızı yayınlamak, her kararın sonucunu kendimizin yaşaması demek: önce ne çıkacak, ana ekranda yer etmeyi ne hak ediyor, ilk haftadan sonra gerçekten ne kullanılıyor. Her uygulama yalnızca demoda iyi görünmek için değil, gerçek kullanıcılarla öğrenmek üzere kurgulanıyor.\n\nOrta Avrupa saat diliminde (CET) çalışıyoruz ve Avrupa, Orta Doğu, Kanada ve ABD'de yüz yüze görüşmelere açığız.",
    },
    cta: {
      heading: "Konuşmak ister misiniz?",
      button: "Görüşme planlayın →",
    },
  },
  en: {
    contact: "Contact",
    footer: "© 2026, Duna Yazılım",
    cookieNotice: "This site uses cookies for analytics.",
    cookieAccept: "Accept",
    cookieReject: "Reject",
    hero: "We're an app studio. We design, build, and publish our own apps for iOS and Android.",
    nav: {
      apps: "Apps",
    },
    apps: {
      label: "Our Apps",
      intro: "Products we design, build, and ship to the stores under our own name.",
    },
    about: {
      label: "About",
      body: "Duna Yazılım is an app studio based in Budapest and Istanbul. We design, build, and publish our own apps under our own name — design, engineering, and launch handled end to end.\n\nRunning our own apps means we live with every decision ourselves: what ships first, what earns a place on the home screen, what actually gets used after week one. Each app is built to learn from real users, not just to demo well.\n\nWe work on Central European time (CET) and are available for in-person meetings across Europe, the Middle East, Canada, and the US.",
    },
    cta: {
      heading: "Want to talk?",
      button: "Schedule a call →",
    },
  },
};

export default function Home() {
  const [lang, setLang] = useState<"tr" | "en">("en");
  const [cookieConsent, setCookieConsent] = useState<"accepted" | "rejected" | null>(null);
  const [consentLoaded, setConsentLoaded] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = texts[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (contactOpen) {
      document.body.classList.add("no-scroll");
    } else {
      document.body.classList.remove("no-scroll");
    }
    return () => document.body.classList.remove("no-scroll");
  }, [contactOpen]);

  useEffect(() => {
    const stored = localStorage.getItem("cookie-consent");
    if (stored === "accepted" || stored === "rejected") {
      setCookieConsent(stored);
    }
    setConsentLoaded(true);
  }, []);

  useEffect(() => {
    if (cookieConsent === "accepted") {
      const app = getFirebaseApp();
      isSupported().then((yes) => {
        if (yes) getAnalytics(app);
      });
    }
  }, [cookieConsent]);

  const handleConsent = (choice: "accepted" | "rejected") => {
    localStorage.setItem("cookie-consent", choice);
    setCookieConsent(choice);
  };

  return (
    <>
      <header className="site-header">
        <nav className="site-nav">
          <a href="#apps">{t.nav.apps}</a>
        </nav>
        <div className="site-actions">
          <button className="nav-button" onClick={() => setContactOpen(true)}>{t.contact}</button>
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
          <img src="/Logo.png" alt="Duna Yazılım Danışmanlık Logo" className="main-logo" />
          <p className="about-text">{t.hero}</p>
          <a
            href="#apps"
            className={`scroll-cue${scrolled ? " scroll-cue--hidden" : ""}`}
            aria-label="Scroll to content"
          >
            ↓
          </a>
        </section>

        <section id="apps" className="section">
          <p className="section-label">{t.apps.label}</p>
          <p className="section-intro">{t.apps.intro}</p>
          <div className="apps-list">
            {apps[lang].map((app) => (
              <article className="app-card" key={app.name}>
                {app.icon ? (
                  <img src={app.icon} alt={app.name} className="app-icon" />
                ) : null}
                <p className="app-name">{app.name}</p>
                <p className="app-tagline">{app.tagline}</p>
                <p>{app.body}</p>
                <p className="app-meta">{app.platform}</p>
                <a
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="app-link"
                >
                  {app.linkLabel} ↗
                </a>
                {app.playHref ? (
                  <>
                    {" / "}
                    <a
                      href={app.playHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="app-link"
                    >
                      Google Play ↗
                    </a>
                  </>
                ) : null}
              </article>
            ))}
          </div>
        </section>

        <section className="section about-section">
          <p className="section-label">{t.about.label}</p>
          {t.about.body.split("\n\n").map((paragraph, i) => (
            <p key={i} className="about-text" style={i === 0 ? { marginTop: 0 } : undefined}>{paragraph}</p>
          ))}
        </section>

        <section className="section cta-section">
          <p className="cta-heading">{t.cta.heading}</p>
          <button className="contact-button" onClick={() => setContactOpen(true)}>
            {t.cta.button}
          </button>
        </section>
      </main>

      {consentLoaded && cookieConsent === null && (
        <div className="cookie-banner">
          <span>{t.cookieNotice}</span>
          <button onClick={() => handleConsent("accepted")}>{t.cookieAccept}</button>
          <span>/</span>
          <button onClick={() => handleConsent("rejected")}>{t.cookieReject}</button>
        </div>
      )}

      <footer>{t.footer}</footer>

      {contactOpen && (
        <div className="contact-overlay" onClick={() => setContactOpen(false)}>
          <div className="contact-popup" onClick={(e) => e.stopPropagation()}>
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
