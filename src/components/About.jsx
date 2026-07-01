import copy from "../data/copy";
import Icon from "./Icon";
import PageLink from "./PageLink";

export default function About({ lang }) {
  const t = copy[lang];

  return (
    <section className="page-section page-enter">
      <div className="shell">
        <div className="section-title">
          <span><Icon type="spark" /> {t.about.summary} <Icon type="spark" /></span>
        </div>
        <div className="about-grid">
          <article className="card logo-panel">
            <img src="/logonexora-navbar.png" alt="Nexora Technology" />
            <h3>Nexora Technology</h3>
            <p>{t.about.established}</p>
          </article>
          <article className="card summary-panel">
            <h2>{t.about.title}</h2>
            <p>{t.about.text}</p>
            <div className="pill-row">
              <span><Icon type="shield" /> Certified Solutions</span>
              <span><Icon type="rocket" /> Agile Execution</span>
            </div>
          </article>
          <article className="card vision-card">
            <div className="icon-box blue"><Icon type="eye" /></div>
            <h3>{t.about.vision}</h3>
            <p>{t.about.visionText}</p>
          </article>
          <article className="card vision-card accent">
            <div className="icon-box bright"><Icon type="rocket" /></div>
            <h3>{t.about.mission}</h3>
            <p>{t.about.missionText}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
