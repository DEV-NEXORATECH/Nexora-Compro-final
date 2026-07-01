import copy from "../data/copy";
import stats from "../data/stats";
import capabilities from "../data/capabilities";
import Icon from "./Icon";
import PageLink from "./PageLink";

export default function Home({ lang }) {
  const t = copy[lang];

  return (
    <section className="page-section home-section page-enter">
      <div className="shell bento-grid">
        <article className="card hero-card">
          <div>
            <p className="overline">{t.home.overline}</p>
            <h1>Nexora Technology</h1>
            <p>{t.home.lead}</p>
            <div className="button-row">
              <PageLink className="primary-button" page="services">{t.home.primary} <Icon type="arrow" /></PageLink>
              <PageLink className="ghost-button" page="contact">{t.home.secondary}</PageLink>
            </div>
            <div className="hero-outcomes">
              <span><Icon type="check" /> {lang === "id" ? "Scope jelas sebelum development" : "Clear scope before development"}</span>
              <span><Icon type="check" /> {lang === "id" ? "UI siap dipakai tim operasional" : "UI ready for daily operations"}</span>
              <span><Icon type="check" /> {lang === "id" ? "Rilis pertama fokus ke value bisnis" : "First release focused on business value"}</span>
            </div>
          </div>
          <div className="watermark-n">N</div>
        </article>

        <aside className="card profile-strip">
          <span />
          {t.profile}
          <span />
        </aside>

        <aside className="card social-card">
          <p className="overline">Stay Connected</p>
          <h3>{t.home.social}</h3>
          <div className="social-row">
            <button><Icon type="link" /></button>
            <button><Icon type="globe" /></button>
            <button><Icon type="message" /></button>
            <button><Icon type="mail" /></button>
          </div>
        </aside>

        <div className="stats-grid">
          {stats[lang].map(([value, label]) => (
            <article className="card stat-card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>

        <article className="card intro-card">
          <p className="overline">{t.home.who}</p>
          <h2>{t.home.title}</h2>
          <p>{t.home.intro}</p>
          <PageLink page="about">{t.home.learn} <Icon type="arrow" /></PageLink>
        </article>

        <article className="card capabilities-card">
          <div className="split-head">
            <div>
              <p className="overline">{t.home.specialization}</p>
              <h2>{t.home.capabilities}</h2>
            </div>
            <p>{t.home.capabilityLead}</p>
          </div>
          <div className="capability-grid">
            {capabilities[lang].map(([title, text], index) => (
              <div className="mini-card" key={title}>
                <div className="icon-box"><Icon type={["network", "code", "globe", "spark"][index]} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="home-cta-band">
            <div>
              <strong>{lang === "id" ? "Belum yakin mulai dari mana?" : "Not sure where to start?"}</strong>
              <p>{lang === "id" ? "Kami bantu pilih scope pertama yang paling berdampak untuk bisnis Anda." : "We help define the first release that creates the most business value."}</p>
            </div>
            <PageLink className="primary-button" page="contact">{lang === "id" ? "Diskusi 30 Menit" : "30-Minute Discovery"} <Icon type="arrow" /></PageLink>
          </div>
        </article>
      </div>
    </section>
  );
}
