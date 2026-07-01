import { useState } from "react";
import featuredApps from "../data/apps";
import copy from "../data/copy";
import Icon from "./Icon";
import PageLink from "./PageLink";

/* ── Dashboard-style top mockup (in the selector card) ── */
function AppMockup({ appId }) {
  return (
    <div className={`au-mockup dash-bg-${appId}`}>
      <div className="au-mockup-topbar" />
      <div className="au-mockup-body">
        <div className="au-mockup-nav">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="au-mockup-content">
          <div className="au-mockup-bar w-60" />
          <div className="au-mockup-bar w-80" />
          <div className="au-mockup-bar w-40" />
          <div className="au-mockup-grid">
            <div className="au-mockup-cell" />
            <div className="au-mockup-cell" />
            <div className="au-mockup-cell" />
            <div className="au-mockup-cell wide" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Showcase screen variations ── */
function ScreenMockup({ type, appId }) {
  return (
    <div className={`sc-screen dash-bg-${appId}`}>
      <div className="sc-topbar">
        <span className="sc-dots" />
      </div>
      {type === "dash" && (
        <div className="sc-body">
          <div className="sc-stat-row">
            <div className="sc-stat" /><div className="sc-stat" /><div className="sc-stat" />
          </div>
          <div className="sc-bars-area">
            {[42, 68, 55, 88, 62, 92, 74].map((h, i) => (
              <span key={i} className="sc-bar" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      )}
      {type === "list" && (
        <div className="sc-body">
          <div className="sc-search-bar" />
          {[1, 2, 3, 4].map((i) => (
            <div className="sc-row" key={i}>
              <span className="sc-row-dot" />
              <span className="sc-row-line long" />
              <span className="sc-row-line" />
            </div>
          ))}
        </div>
      )}
      {type === "chart" && (
        <div className="sc-body">
          <div className="sc-area-wrap">
            <div className="sc-area-fill" />
          </div>
          <div className="sc-legend">
            <span /><span /><span />
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Screenshot + 3-tier pricing showcase below the main card ── */
function AppShowcase({ app, lang, t }) {
  return (
    <div className="sc-section" key={app.id}>

      {/* Screenshot cards */}
      <div className="sc-head">
        <span className="sc-label"><Icon type="spark" />{t.screenshotLabel}</span>
      </div>
      <div className="sc-grid">
        {app.showcase.map((item, i) => (
          <div className="sc-card" key={i}>
            <div className="sc-card-screen">
              <ScreenMockup type={item.screen} appId={app.id} />
            </div>
            <div className="sc-card-info">
              <span className="sc-card-num">{String(i + 1).padStart(2, "0")}</span>
              <h4 className="sc-card-title">{item.title}</h4>
              <p className="sc-card-desc">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 3-tier pricing cards */}
      <div className="sc-pricing-head">
        <span className="sc-label"><Icon type="chart" />{lang === "id" ? "Pilihan Harga" : "Pricing Plans"}</span>
      </div>
      <div className="sc-pricing-grid">
        {app.pricing.map((plan) => (
          <div className={`sc-pricing-card${plan.recommended ? " recommended" : ""}`} key={plan.tier}>
            {plan.recommended && (
              <span className="sc-pricing-badge">
                <Icon type="spark" />
                {lang === "id" ? "Terpopuler" : "Most Popular"}
              </span>
            )}
            <span className="sc-pricing-tier">{plan.tier}</span>
            <div className="sc-pricing-amount-row">
              <strong className="sc-pricing-amount">{plan.amount}</strong>
              {plan.period && <span className="sc-pricing-period">{plan.period}</span>}
            </div>
            <p className="sc-pricing-tagline">{plan.tagline}</p>
            <ul className="sc-pricing-features">
              {plan.features.map((f) => (
                <li key={f}><Icon type="check" />{f}</li>
              ))}
            </ul>
            <PageLink
              className={`sc-pricing-cta-btn${plan.recommended ? " primary" : " outline"}`}
              page="contact"
            >
              {plan.amount === "Custom"
                ? (lang === "id" ? "Hubungi Kami" : "Contact Us")
                : t.pricingCta}
              <Icon type="arrow" />
            </PageLink>
          </div>
        ))}
      </div>

    </div>
  );
}

/* ── Main export ── */
export default function AplikasiUnggulan({ lang }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const t = copy[lang].services;
  const apps = featuredApps[lang];
  const app = apps[activeIndex];

  return (
    <section className="au-section page-enter">
      <div className="shell">

        {/* ── Section Header ── */}
        <div className="au-header">
          <span className="au-overline"><Icon type="spark" />Nexora Apps</span>
          <h2 className="au-title">{t.title}</h2>
          <p className="au-subtitle">{t.lead}</p>
          <p className="au-subtitle-2">{t.leadSub}</p>
        </div>

        {/* ── Main Interactive Card ── */}
        <div className="au-main-card">

          {/* Sidebar */}
          <aside className="au-sidebar">
            <p className="au-sidebar-label">{t.sidebarLabel}</p>
            {apps.map((a, i) => (
              <button
                key={a.id}
                className={`au-sidebar-item${i === activeIndex ? " active" : ""}`}
                onClick={() => setActiveIndex(i)}
                type="button"
              >
                <span className="au-sidebar-name">{a.name}</span>
                <Icon type="arrow" />
              </button>
            ))}
          </aside>

          {/* Detail Panel */}
          <div className="au-detail">

            <div className="au-detail-content" key={`content-${activeIndex}`}>
              <span className="au-badge">{app.badge}</span>
              <h3 className="au-app-title">{app.name}</h3>
              <p className="au-app-subtitle">{app.subtitle}</p>
              <p className="au-app-desc">{app.description}</p>
              <ul className="au-features">
                {app.details.map((detail) => (
                  <li key={detail}>
                    <Icon type="check" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="au-mockup-wrap" key={`mockup-${activeIndex}`}>
              <AppMockup appId={app.id} />
            </div>

          </div>
        </div>

        {/* ── App Showcase (screenshots + pricing) ── */}
        <AppShowcase app={app} lang={lang} t={t} key={`showcase-${activeIndex}`} />

        {/* ── CTA ── */}
        <div className="au-cta-wrap">
          <div className="au-cta-buttons">
            <PageLink className="primary-button" page="contact">
              {t.primary} <Icon type="arrow" />
            </PageLink>
            <PageLink className="ghost-button" page="contact">
              {t.secondary} <Icon type="spark" />
            </PageLink>
            <PageLink className="au-consult-button" page="contact">
              <Icon type="shield" />
              {t.itConsult}
            </PageLink>
          </div>
          <p className="au-note">{t.note}</p>
        </div>

      </div>
    </section>
  );
}
