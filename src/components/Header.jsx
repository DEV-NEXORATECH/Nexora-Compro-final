import { useState } from "react";
import navItems from "../data/navItems";
import copy from "../data/copy";
import { getCurrentPage, navigateTo } from "../utils/navigation";
import PageLink from "./PageLink";

export default function Header({ lang, setLang }) {
  const [open, setOpen] = useState(false);
  const currentPage = getCurrentPage();

  return (
    <header className="site-header">
      <div className="shell nav-shell">
        <PageLink className="brand" page="home" ariaLabel="Nexora">
          <img src="/logonexora-navbar.png" alt="" />
        </PageLink>
        <button
          className={`menu-button ${open ? "active" : ""}`}
          type="button"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={open ? "open" : ""}>
          {navItems.map((item) => (
            <a
              className={currentPage === item.path ? "active" : ""}
              key={item.path}
              href={item.url}
              onClick={(event) => {
                event.preventDefault();
                navigateTo(item.path);
                setOpen(false);
              }}
            >
              {item.label[lang]}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <div className="language-switch" role="group" aria-label="Language selector">
            <button className={lang === "id" ? "active" : ""} type="button" onClick={() => setLang("id")}>ID</button>
            <button className={lang === "en" ? "active" : ""} type="button" onClick={() => setLang("en")}>EN</button>
          </div>
          <PageLink className="consult-button" page="contact">{copy[lang].consult}</PageLink>
        </div>
      </div>
    </header>
  );
}
