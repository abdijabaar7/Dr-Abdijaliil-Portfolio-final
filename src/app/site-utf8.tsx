"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import { messages, type Locale } from "./messages-utf8";

const routes = ["", "about", "expertise", "treatments", "testimonials", "contact"] as const;
const jointPositions: Record<string, { top: string; left: string }> = {
  Spine: { top: "33%", left: "50%" }, Shoulder: { top: "23%", left: "36%" }, Elbow: { top: "37%", left: "29%" }, Wrist: { top: "48%", left: "25%" },
  Hip: { top: "51%", left: "43%" }, Knee: { top: "69%", left: "45%" }, Ankle: { top: "85%", left: "46%" }, Foot: { top: "92%", left: "45%" },
};
export function Site({ locale, slug }: { locale: Locale; slug: string[] }) {
  const t = messages[locale];
  const path = slug[0] ?? "";
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [menu, setMenu] = useState(false);
  const [selectedJoint, setSelectedJoint] = useState("Knee");
  const selectedJointInfo = t.jointInfo.find(({ id }) => id === selectedJoint) ?? t.jointInfo[5];
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const initial = saved === "dark" || saved === "light" ? saved : (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    document.documentElement.dataset.theme = initial; requestAnimationFrame(() => setTheme(initial));
  }, []);
  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next); document.documentElement.dataset.theme = next; localStorage.setItem("theme", next);
  }
  const href = (route: string, lang = locale) => `/${lang}${route ? `/${route}` : ""}`;
  const navItems = routes.map((key, i) => ({ key, label: i === 0 ? t.nav.home : t.nav[key as keyof typeof t.nav] }));  const mainRef = useRef<HTMLElement>(null);
  useGSAP(() => {
    let active = true;
    let animationContext: { revert: () => void } | undefined;
    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([core, plugin]) => {
      if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const { gsap } = core;
      gsap.registerPlugin(plugin.ScrollTrigger);
      animationContext = gsap.context(() => {
        const heroCopy = gsap.utils.toArray<HTMLElement>(".hero-copy > .eyebrow, .hero h1, .hero-subtitle, .hero-intro, .hero-actions, .hero-metrics");
        const portrait = gsap.utils.toArray<HTMLElement>(".hero .portrait-frame");
        if (heroCopy.length) gsap.fromTo(heroCopy, { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: "power3.out", clearProps: "all" });
        if (portrait.length) gsap.fromTo(portrait, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 0.7, delay: 0.25, ease: "power3.out" });
        gsap.utils.toArray<HTMLElement>(".intro-section, .expertise-card, .content-grid, .anatomy-information, .form-card, .testimonial-section").forEach((element) => {
          gsap.fromTo(element, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", scrollTrigger: { trigger: element, start: "top 82%", once: true } });
        });
      }, mainRef);
    });
    return () => { active = false; animationContext?.revert(); };
  }, { scope: mainRef });
  const isAdmin = slug[0] === "admin";
  const heading = path === "about" ? t.nav.about : path === "expertise" ? t.expertiseTitle : path === "treatments" || path === "anatomy" ? (path === "anatomy" ? t.anatomyTitle : t.treatmentsTitle) : path === "testimonials" ? t.testimonialsTitle : path === "booking" ? t.bookingTitle : path === "contact" ? t.contactTitle : isAdmin ? (slug[1] === "login" ? t.loginTitle : t.dashboard) : "";
  return <>
    <header className="topbar"><div className="nav-wrap">
      <Link className="brand" href={href("")} aria-label={t.footer}><span className="brand-mark">A</span><span><b>Dr. Abdijalil</b><small>ORTHOPAEDICS - TRAUMA CARE</small></span></Link>
      <button className="menu-toggle" onClick={() => setMenu(!menu)} aria-label={t.menu} aria-expanded={menu}>{"\u2630"}</button>
      <nav className={menu ? "nav-links open" : "nav-links"} aria-label="Main navigation">{isAdmin ? <Link href={href("admin")}>{t.dashboard}</Link> : navItems.map(item => <Link key={item.key} aria-current={path === item.key ? "page" : undefined} href={href(item.key)}>{item.label}</Link>)}<Link className="button button-small" href={href(isAdmin ? "admin/login" : "booking")}>{isAdmin ? t.admin : t.nav.book}</Link></nav>
      <div className="utilities"><Link href={href(path, locale === "en" ? "so" : "en")} className="lang-switch" aria-label={t.language}>{locale === "en" ? "SO" : "EN"}</Link><button className="icon-button" aria-label={t.theme} onClick={toggleTheme}>{theme === "dark" ? "\u263c" : "\u25d0"}</button></div>
    </div></header>
    <main ref={mainRef}>
      {heading && path !== "expertise" && path !== "booking" && path !== "about" && path !== "anatomy" && path !== "treatments" ? <section className="page-title"><span className="eyebrow">{t.eyebrow}</span><h1>{heading}</h1></section> : null}
      {!path && !isAdmin && <>
        <section className="hero"><div className="hero-copy"><span className="eyebrow hero-location"><i className="status-dot" />{t.heroLocation}</span><h1>{t.hero}</h1><p className="hero-subtitle">{t.footer} - {t.heroRole}</p><p className="hero-intro">{t.intro}</p><div className="hero-actions"><Link className="button" href={href("booking")}>{t.nav.book}<span>{"\u2192"}</span></Link><Link className="button button-secondary" href={href("anatomy")}>{t.anatomyCta}<span>{"\u2197"}</span></Link></div></div><div className="hero-art"><div className="portrait-frame"><div className="portrait-placeholder"><span className="portrait-monogram">AA</span><span className="portrait-caption">{t.placeholder}</span></div><div className="portrait-caption-row"><span>{t.footer}<small>{t.verificationPending}</small></span><b>MD</b></div></div><div className="art-stamp"><span>{t.verificationPending}</span></div></div></section>
        <section className="stats-strip" aria-label={t.verificationPending}>{t.stats.map((stat) => <article key={stat}><b>--</b><span>{stat}</span><small>{t.verificationPending}</small></article>)}</section>
        <section className="intro-section section-wrap"><div><span className="eyebrow">01 / {t.focus}</span><h2>{t.expertiseTitle}</h2></div><div><p>{t.expertiseSub}</p><Link className="text-link" href={href("expertise")}>{t.explore} <span>{"\u2192"}</span></Link></div></section>
      </>}
      {path === "about" && <><section className="about-hero"><div className="about-portrait"><div className="portrait-card"><div className="portrait-placeholder"><span className="portrait-monogram">AA</span><span className="portrait-caption">{t.placeholder}</span></div><div className="about-portrait-caption">{t.verificationPending}</div></div></div><div className="about-profile"><span className="eyebrow">{t.eyebrow}</span><h1>{t.footer}</h1><p className="about-role">{t.aboutRole}</p><p>{t.intro}</p><div className="about-stats">{t.stats.map((stat) => <article key={stat}><b>--</b><span>{stat}</span><small>{t.verificationPending}</small></article>)}</div></div></section><section className="about-details section-wrap"><div><h2>{t.journeyTitle}</h2><div className="journey-list">{[[t.clinicalPractice,t.clinicalRole],[t.education,t.educationRole],[t.certifications,t.certificationRole]].map(([label,title])=><article key={label}><span>{label}</span><h3>{title}</h3><p>{t.placeholder}</p></article>)}</div></div><div className="about-values"><h2>{t.valuesTitle}</h2><article><h3>{t.valuesSubtitle}</h3><p>{t.valuesDescription}</p></article><div className="clinic-placeholder"><span className="clinic-placeholder-mark">+</span><span>{t.placeholder}</span></div></div></section></>}
      {path === "expertise" && <section className="section-wrap expertise-page"><div className="expertise-intro"><div className="expertise-heading"><span className="eyebrow">{t.expertiseEyebrow}</span><h1>{t.expertiseTitle}</h1><p className="section-intro">{t.expertiseSub}</p></div><div className="expertise-visual"><Image src="/anatomy-stitch-reference.png" alt={t.expertiseImageAlt} width={896} height={1200} priority/><p>{t.anatomyBlocked}</p></div></div><div className="expertise-grid">{t.expertiseItems.map((item,i)=><article className="expertise-card" key={item.title}><span className="card-index">0{i+1}</span><div className="joint-icon" aria-hidden="true">{["◉","✚","⌁","◇","◎","⌖","◌","＋"][i]}</div><h2>{item.title}</h2><p>{item.description}</p><Link href={href("treatments")} className="text-link">{t.learnMore} <span>{"\u2192"}</span></Link></article>)}</div></section>}
      {(path === "treatments" || path === "anatomy") && <><section className="anatomy-header"><div><span className="eyebrow">{t.educationalAnatomy}</span><h1>{path === "anatomy" ? t.anatomyTitle : t.treatmentsTitle}</h1><p>{t.anatomySub}</p></div><div className="anatomy-tools"><button type="button" disabled>{t.front}</button><button type="button" disabled>{t.back}</button><button type="button" disabled aria-label={t.anatomyBlocked}>1.0x</button><button type="button" disabled>{t.resetCamera}</button></div></section><section className="section-wrap anatomy-workspace"><div className="anatomy-viewer"><div className="viewer-label"><span>{t.anatomyStaticLabel}</span><span>{t.anatomyBlocked}</span></div><div className="anatomy-canvas"><Image className="skeleton-illustration" src="/anatomy-stitch-reference.png" alt={t.expertiseImageAlt} width={896} height={1200} priority/>{t.jointInfo.map((joint) => <button key={joint.id} type="button" className={`joint-hotspot${selectedJoint === joint.id ? " selected" : ""}`} style={jointPositions[joint.id]} aria-label={joint.title} aria-pressed={selectedJoint === joint.id} onClick={() => setSelectedJoint(joint.id)} />)}<span className="static-model-badge">{t.anatomyStaticLabel}</span></div><label className="rotation-control"><span>{t.anatomyBlocked}</span><input type="range" min="0" max="360" value="0" disabled aria-label={t.anatomyBlocked}/></label></div><aside className="anatomy-information"><span className="eyebrow">{t.selectedFocus}</span><h2>{t.jointSelectLabel}</h2><div className="joint-selectors">{t.jointInfo.map((joint) => <button key={joint.id} type="button" aria-pressed={selectedJoint === joint.id} className={selectedJoint === joint.id ? "active" : ""} onClick={() => setSelectedJoint(joint.id)}>{joint.label}</button>)}</div><article className="joint-detail"><span>{t.educationalAnatomy}</span><h3>{selectedJointInfo.title}</h3><p>{selectedJointInfo.summary}</p><div className="notice">{t.anatomyDisclaimer} {t.disclaimer}</div><Link className="button" href={href("booking")}>{t.anatomyCtaLabel}</Link></article></aside></section></>}
      {path === "testimonials" && <section className="section-wrap testimonial-section"><div className="quote-mark">{"\u201c"}</div><blockquote>{t.sample}</blockquote><span className="eyebrow">{"\u2014"} {t.placeholder}</span></section>}
      {path === "booking" && <><section className="page-title booking-title"><span className="eyebrow">{t.bookingEyebrow}</span><h1>{t.bookingTitle}</h1><p>{t.bookingSub}</p></section><section className="section-wrap booking-layout"><form className="form-card booking-form" action="#"><div className="booking-control"><span className="field-label">{t.consultationType}</span><div className="consultation-options"><button type="button" disabled>{t.inPerson}</button><button type="button" disabled>{t.online}</button></div></div><div className="booking-fields"><label>{t.name}<input required disabled placeholder={t.placeholder}/></label><label>{t.phone}<input type="tel" required disabled placeholder={t.placeholder}/></label><label>{t.service}<select disabled><option>{t.placeholder}</option>{t.serviceOptions.map((option) => <option key={option}>{option}</option>)}</select></label><label>{t.preferredDate}<input type="date" disabled/></label></div><div className="booking-control"><span className="field-label">{t.availableSlots}</span><div className="time-slots"><button type="button" disabled>09:00 AM</button><button type="button" disabled>11:30 AM</button><button type="button" disabled>03:00 PM</button></div></div><button className="button" disabled>{t.submit}</button><p className="form-note">{t.unavailable}</p></form><aside className="booking-summary"><div className="summary-heading"><h2>{t.bookingSummary}</h2><span className="status-pill">{t.bookingStatus}</span></div><dl><div><dt>{t.bookingType}</dt><dd>{t.placeholder}</dd></div><div><dt>{t.service}</dt><dd>{t.placeholder}</dd></div><div><dt>{t.bookingDate}</dt><dd>{t.placeholder}</dd></div><div><dt>{t.bookingTime}</dt><dd>{t.placeholder}</dd></div></dl><p className="notice">{t.bookingSub}</p></aside></section></>}
      {path === "contact" && <section className="section-wrap form-layout"><div className="form-intro"><span className="eyebrow">CONTACT</span><h2>{t.contactTitle}</h2><p>{t.contactSub}</p><div className="profile-facts"><div><span>{t.location}</span><b>{t.locationText}</b></div><div><span>{t.emailPhone}</span><b>{t.placeholder}</b></div></div></div><form className="form-card" action="#"><h2>{t.send}</h2><label>{t.name}<input required disabled placeholder={t.placeholder}/></label><label>{t.email}<input type="email" required disabled placeholder={t.placeholder}/></label><label>{t.message}<textarea disabled rows={5} placeholder={t.placeholder}/></label><button className="button" disabled>{t.submit}</button><p className="form-note">{t.unavailable}</p></form></section>}
      {isAdmin && <section className="section-wrap admin-layout"><aside className="admin-side"><b>DR. ABDIJALIL</b>{[t.dashboard,t.appointments,t.nav.about,t.nav.expertise,t.nav.testimonials,t.gallery,t.settings].map(x=><a key={x}>{x}<span>{"\u203a"}</span></a>)}</aside><div className="admin-main"><span className="eyebrow">{t.administration}</span><h2>{slug[1] === "login" ? t.loginTitle : t.dashboard}</h2><p>{t.loginSub}</p><div className="notice">{t.pending}: {t.unavailable}</div>{slug[1] !== "login" && <><div className="admin-stats">{[t.appointments,t.pending,t.confirmed].map(x=><article key={x}><span>{x}</span><b>{"\u2014"}</b></article>)}</div><div className="form-card"><h3>{t.appointments}</h3><p>{t.unavailable}</p></div></>}</div></section>}
      <section className="disclaimer-band"><span>{"\u2192"}</span><p>{t.disclaimer}</p></section>
    </main>
    <footer className="footer"><div><Link className="brand" href={href("")}><span className="brand-mark">A</span><span><b>{t.footer}</b><small>ORTHOPAEDICS - TRAUMA CARE</small></span></Link><p>{t.locationText}</p></div><div className="footer-links"><Link href={href("expertise")}>{t.nav.expertise}</Link><Link href={href("anatomy")}>{t.anatomyTitle}</Link><Link href={href("contact")}>{t.nav.contact}</Link></div><span>(c) {new Date().getFullYear()} - {t.placeholder}</span></footer>
  </>;
}

