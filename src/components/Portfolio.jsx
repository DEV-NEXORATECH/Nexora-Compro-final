import copy from "../data/copy";
import projects from "../data/projects";
import Icon from "./Icon";
import PageLink from "./PageLink";

export default function Portfolio({ lang }) {
  const t = copy[lang];

  return (
    <section className="page-section page-enter">
      <div className="shell portfolio-layout">
        <article className="card showcase-card">
          <div className="card-head">
            <p className="overline">{t.portfolio.badge}</p>
            <PageLink page="contact">{t.portfolio.view} <Icon type="arrow" /></PageLink>
          </div>
          <div className="project-grid">
            {projects[lang].map(([title, text], index) => (
              <article className="project-card" key={title}>
                <div className={`project-visual visual-${index + 1}`} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </article>
        <aside className="card map-card">
          <h3><Icon type="pin" /> {t.portfolio.hq}</h3>
          <div className="map-visual">
            <span />
          </div>
          <h4>{t.portfolio.hqPlace}</h4>
          <p>{t.portfolio.hqText}</p>
        </aside>
      </div>
    </section>
  );
}
