"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import {
  copy,
  needs,
  projectOrder,
  type Lang,
  type NeedId,
  type WorkFilter,
} from "@/lib/content";
import {
  getDeviceId,
  mergeInquiries,
  readLocalInquiries,
  type InquiryRecord,
} from "@/lib/inquiries";
import { contactKind, NEED_IDS } from "@/lib/validation";
import Link from "next/link";
import { ProjectPreview } from "@/components/Previews";

const filters: WorkFilter[] = ["all", "local", "ecommerce", "apps"];
const CONTACT_EMAIL = "rogeliorivera156@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function Portfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState<WorkFilter>("all");
  const [caseId, setCaseId] = useState<"honey" | "hive" | null>(null);
  const [ownerOpen, setOwnerOpen] = useState(false);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<"validation" | "contact" | "need" | "send" | null>(null);
  const [need, setNeed] = useState<NeedId | "">("");

  const t = copy[lang];

  useEffect(() => {
    const saved = localStorage.getItem("rjr-lang");
    if (saved === "en" || saved === "es") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("rjr-lang", lang);
  }, [lang]);

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) entry.target.classList.add("is-in");
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [lang, filter]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setCaseId(null);
        setOwnerOpen(false);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = caseId || ownerOpen || menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [caseId, ownerOpen, menuOpen]);

  const visibleProjects = useMemo(
    () => projectOrder.filter((project) => filter === "all" || project.filter === filter),
    [filter],
  );

  async function refreshInquiries() {
    const local = readLocalInquiries();
    setInquiries(local);
    try {
      const deviceId = getDeviceId();
      const response = await fetch(`/api/inquiries?device=${encodeURIComponent(deviceId)}`);
      if (!response.ok) return;
      const data = (await response.json()) as { inquiries?: InquiryRecord[] };
      setInquiries(mergeInquiries(data.inquiries ?? [], local));
    } catch {
      setInquiries(local);
    }
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const form = event.currentTarget;
    const data = new FormData(form);
    const payload = {
      deviceId: getDeviceId(),
      name: String(data.get("name") ?? "").trim(),
      business: String(data.get("business") ?? "").trim(),
      need: String(data.get("need") ?? "").trim(),
      contact: String(data.get("contact") ?? "").trim(),
      note: String(data.get("note") ?? "").trim(),
      company: String(data.get("company") ?? ""),
      lang,
    };

    if (!payload.name || !payload.business || !payload.contact) {
      setFormError("validation");
      return;
    }
    if (!NEED_IDS.includes(payload.need as (typeof NEED_IDS)[number])) {
      setFormError("need");
      return;
    }
    if (!contactKind(payload.contact)) {
      setFormError("contact");
      return;
    }

    setSending(true);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!response.ok || !result?.ok) {
        if (result?.error === "invalid_contact") setFormError("contact");
        else if (result?.error === "invalid") setFormError("validation");
        else setFormError("send");
        return;
      }
      setSent(true);
      setNeed("");
      form.reset();
    } catch {
      setFormError("send");
    } finally {
      setSending(false);
    }
  }

  function actionLabel(project: (typeof projectOrder)[number]) {
    if (project.action === "live") return t.work.visit;
    if (project.id === "bills") return t.work.tryDemo;
    if (project.action === "demo") return t.work.demo;
    return t.work.study;
  }

  function needLabel(id: string) {
    return needs.find((item) => item.id === id)?.[lang] ?? id;
  }

  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>

      <header className={caseId || ownerOpen ? "nav-wrap is-hidden" : "nav-wrap"}>
        <nav className="nav" aria-label={t.brand}>
          <a className="brand" href="#top">
            <span className="brand-mark">RJ</span>
            <span>
              <strong>{t.brand}</strong>
              <small>{t.domain}</small>
            </span>
          </a>

          <div className="nav-links">
            <a href="#work">{t.nav.work}</a>
            <a href="#services">{t.nav.services}</a>
            <a href="#process">{t.nav.process}</a>
            <a href="#contact">{t.nav.contact}</a>
          </div>

          <div className="nav-tools">
            <div className="lang" role="group" aria-label={t.nav.language}>
              <button type="button" className={lang === "en" ? "on" : ""} onClick={() => setLang("en")}>
                EN
              </button>
              <span>/</span>
              <button type="button" className={lang === "es" ? "on" : ""} onClick={() => setLang("es")}>
                ES
              </button>
            </div>
            <a className="btn btn-gold nav-cta" href="#contact">
              {t.nav.start}
            </a>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? t.nav.close : t.nav.menu}
            </button>
          </div>
        </nav>

        {menuOpen ? (
          <div className="mobile-menu" id="mobile-menu">
            <a href="#work" onClick={() => setMenuOpen(false)}>
              {t.nav.work}
            </a>
            <a href="#services" onClick={() => setMenuOpen(false)}>
              {t.nav.services}
            </a>
            <a href="#process" onClick={() => setMenuOpen(false)}>
              {t.nav.process}
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              {t.nav.contact}
            </a>
            <a className="btn btn-gold" href="#contact" onClick={() => setMenuOpen(false)}>
              {t.nav.start}
            </a>
          </div>
        ) : null}
      </header>

      <main id="main">
        <section className="hero" id="top">
            <div className="hero-inner">
            <div className="hero-copy">
              <h1>{t.hero.headline}</h1>
              <p className="hero-sub">{t.hero.sub}</p>
              <div className="hero-ctas">
                <a className="btn btn-gold" href="#work">
                  {t.hero.seeWork}
                </a>
                <a className="btn btn-ghost" href="#contact">
                  {t.hero.start}
                </a>
              </div>
              <ul className="trust">
                {t.hero.trust.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="work">
          <div className="section-head" data-reveal>
            <h2>{t.work.title}</h2>
          </div>

          <div className="filters" role="tablist" aria-label={t.work.title}>
            {filters.map((id) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={filter === id}
                className={filter === id ? "on" : ""}
                onClick={() => setFilter(id)}
              >
                {t.work.filters[id]}
              </button>
            ))}
          </div>

          <div className="work-grid">
            {visibleProjects.map((project) => {
              const item = t.projects[project.id];
              return (
                <article className="work-card" key={project.id} data-reveal>
                  <ProjectPreview id={project.id} lang={lang} />
                  <div className="work-body">
                    <p className="tag">{item.tag}</p>
                    <h3>{item.title}</h3>
                    <p>
                      <strong>{t.work.problem}. </strong>
                      {item.problem}
                    </p>
                    <p>
                      <strong>{t.work.built}. </strong>
                      {item.built}
                    </p>
                    {project.href ? (
                      <a className="btn btn-ink" href={project.href} target="_blank" rel="noopener noreferrer">
                        {actionLabel(project)}
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-ink"
                        onClick={() => setCaseId(project.id as "honey" | "hive")}
                      >
                        {actionLabel(project)}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
          {visibleProjects.length === 0 ? <p className="empty">{t.work.empty}</p> : null}
        </section>

        <section className="section section-alt" id="services">
          <div className="section-head" data-reveal>
            <h2>{t.services.title}</h2>
            <p>{t.services.lede}</p>
          </div>
          <div className="service-grid">
            {t.services.items.map((service) => (
              <article className="service-card" key={service.name} data-reveal>
                <h3>{service.name}</h3>
                <p>{service.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="process">
          <div className="section-head" data-reveal>
            <h2>{t.process.title}</h2>
          </div>
          <ol className="process-grid">
            {t.process.steps.map((step) => (
              <li key={step.num} data-reveal>
                <span>
                  {step.num} · {step.title}
                </span>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="section contact" id="contact">
          <div className="contact-grid">
            <div data-reveal>
              <h2>{t.contact.title}</h2>
              <p className="contact-lede">{t.contact.lede}</p>
              <p className="direct-label">{t.contact.direct}</p>
              <span
                className="direct-email"
                dangerouslySetInnerHTML={{
                  __html:
                    '<!--email_off--><a class="direct-link" href="mailto:' +
                    CONTACT_EMAIL +
                    '">' +
                    escapeHtml(t.contact.email) +
                    ": " +
                    CONTACT_EMAIL +
                    "</a><!--/email_off-->",
                }}
              />
              <a
                className="direct-link"
                href="https://www.tiktok.com/@rogeliojrivera"
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.contact.tiktok}: @rogeliojrivera
              </a>
            </div>

            <div className="form-card" data-reveal>
              {sent ? (
                <div className="confirm" role="status">
                  <h3>{t.contact.successTitle}</h3>
                  <p>{t.contact.successBody}</p>
                  <button type="button" className="btn btn-ink" onClick={() => setSent(false)}>
                    {t.contact.another}
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} method="post" action="/api/inquiries" noValidate>
                  <label>
                    {t.contact.name}
                    <input name="name" autoComplete="name" required maxLength={80} />
                  </label>
                  <label>
                    {t.contact.business}
                    <input name="business" autoComplete="organization" required maxLength={120} />
                  </label>
                  <label>
                    {t.contact.need}
                    <select
                      name="need"
                      required
                      value={need}
                      onChange={(event) => setNeed(event.target.value as NeedId | "")}
                    >
                      <option value="">{t.contact.needPlaceholder}</option>
                      {needs.map((item) => (
                        <option key={item.id} value={item.id}>
                          {item[lang]}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {t.contact.contact}
                    <input name="contact" required maxLength={120} />
                  </label>
                  <label>
                    {t.contact.note}
                    <textarea name="note" rows={4} maxLength={1000} placeholder={t.contact.notePlaceholder} />
                  </label>
                  <label className="hp" aria-hidden="true">
                    Company
                    <input name="company" tabIndex={-1} autoComplete="off" />
                  </label>
                  {formError ? (
                    <p className="form-error" role="alert">
                      {formError === "contact"
                        ? t.contact.errorContact
                        : formError === "need"
                          ? t.contact.errorNeed
                          : formError === "send"
                            ? t.contact.errorSend
                            : t.contact.error}{" "}
                      {formError === "send" ? (
                        <span
                          dangerouslySetInnerHTML={{
                            __html:
                              '<!--email_off--><a class="form-error-mail" href="mailto:' +
                              CONTACT_EMAIL +
                              '">' +
                              CONTACT_EMAIL +
                              "</a><!--/email_off-->",
                          }}
                        />
                      ) : null}
                    </p>
                  ) : null}
                  <button className="btn btn-gold" type="submit" disabled={sending}>
                    {sending ? t.contact.sending : t.contact.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>{t.footer.line}</p>
          <nav className="footer-links" aria-label={t.footer.legal}>
            <Link href="/privacy">{t.footer.privacy}</Link>
            <Link href="/terms">{t.footer.terms}</Link>
            <button
              type="button"
              className="owner-link"
              onClick={() => {
                setOwnerOpen(true);
                void refreshInquiries();
              }}
            >
              {t.footer.owner}
            </button>
          </nav>
        </div>
      </footer>

      {caseId ? (
        <div className="overlay" onClick={() => setCaseId(null)}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sheet-top">
              <p className="eyebrow dark">{t.cases[caseId].kicker}</p>
              <button type="button" className="sheet-close" onClick={() => setCaseId(null)}>
                {t.cases[caseId].close}
              </button>
            </div>
            <h2 id="case-title">{t.cases[caseId].title}</h2>
            <p className="case-place">{t.cases[caseId].place}</p>
            <ProjectPreview id={caseId} lang={lang} />
            {t.cases[caseId].sections.map((section) => (
              <section key={section.heading}>
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </section>
            ))}
            <button type="button" className="btn btn-ink" onClick={() => setCaseId(null)}>
              {t.cases[caseId].close}
            </button>
          </div>
        </div>
      ) : null}

      {ownerOpen ? (
        <div className="overlay" onClick={() => setOwnerOpen(false)}>
          <div
            className="sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="owner-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sheet-top">
              <h2 id="owner-title">{t.owner.title}</h2>
              <button type="button" className="sheet-close" onClick={() => setOwnerOpen(false)}>
                {t.owner.close}
              </button>
            </div>
            <p className="case-place">{t.owner.lede}</p>
            {inquiries.length === 0 ? (
              <p className="empty">{t.owner.empty}</p>
            ) : (
              <ul className="inquiry-list">
                {inquiries.map((inquiry) => (
                  <li key={inquiry.id}>
                    <strong>{inquiry.name}</strong>
                    <span>{inquiry.business}</span>
                    <span>{needLabel(inquiry.need)}</span>
                    <span>{inquiry.contact}</span>
                    {inquiry.note ? <p>{inquiry.note}</p> : null}
                    <small>
                      {t.owner.sampleNote} · {new Date(inquiry.createdAt).toLocaleString(lang === "es" ? "es-US" : "en-US")}
                    </small>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" className="btn btn-ink" onClick={() => setOwnerOpen(false)}>
              {t.owner.close}
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
