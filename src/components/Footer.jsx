import navItems from "../data/navItems";
import copy from "../data/copy";
import Icon from "./Icon";
import PageLink from "./PageLink";

export default function Footer({ lang }) {
  const t = copy[lang];

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-top">
          <div className="footer-brand">
            <img src="/logonexora-navbar.png" alt="Nexora Technology" />
            <p>{lang === "id" ? "Membangun fondasi digital yang scalable untuk bisnis modern." : "Engineering scalable digital foundations for modern businesses."}</p>
          </div>
          <nav className="footer-nav" aria-label="Footer navigation">
            {navItems.map((item) => <PageLink key={item.path} page={item.path}>{item.label[lang]}</PageLink>)}
            <PageLink page="home">Privacy Policy</PageLink>
          </nav>
          <div className="footer-social" aria-label="Social links">
            <button type="button" aria-label="Website"><Icon type="globe" /></button>
            <button type="button" aria-label="Email"><Icon type="mail" /></button>
            <button type="button" aria-label="Message"><Icon type="message" /></button>
          </div>
        </div>
        <div className="footer-bottom">
          <p>{t.footer}</p>
          <span>Bandung, Indonesia</span>
        </div>
      </div>
    </footer>
  );
}
