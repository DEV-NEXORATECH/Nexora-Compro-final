import copy from "../data/copy";
import contactItems from "../data/contactItems";
import Icon from "./Icon";
import PageLink from "./PageLink";

export default function Contact({ lang }) {
  const t = copy[lang];

  return (
    <section className="page-section contact-section page-enter">
      <div className="shell contact-grid">
        <aside className="contact-info">
          <span className="soft-pill">{t.contact.badge}</span>
          <h2>{t.contact.title}</h2>
          <p>{t.contact.lead}</p>
          <h3>{t.contact.info}</h3>
          <div className="info-list">
            {contactItems[lang].map(([label, value], index) => (
              <div className="info-item" key={label}>
                <div className="round-icon"><Icon type={["phone", "mail", "globe", "pin"][index]} /></div>
                <div>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              </div>
            ))}
          </div>
          <div className="contact-map">
            <div className="pin"><Icon type="pin" /></div>
            <span>{t.contact.map}</span>
          </div>
        </aside>

        <div className="contact-side">
          <form className="card contact-form">
            <h2>{t.contact.formTitle}</h2>
            <div className="form-grid">
              <label>Full Name<input placeholder="John Doe" /></label>
              <label>Company Name<input placeholder="Acme Inc." /></label>
              <label>Email Address<input placeholder="john@example.com" /></label>
              <label>Phone Number<input placeholder="+62 22..." /></label>
            </div>
            <label>Project Type<select defaultValue="Software Development"><option>Software Development</option><option>Digital Transformation</option><option>Cloud Advisory</option></select></label>
            <label>Message<textarea placeholder={t.contact.messagePlaceholder} /></label>
            <button className="primary-button form-button" type="button">{t.contact.send} <Icon type="arrow" /></button>
            <p className="privacy">{t.contact.privacy} <PageLink page="home">Privacy Policy</PageLink>.</p>
          </form>
          <div className="card trust-card">
            <div className="avatar-row"><span /><span /><span /></div>
            <div>
              <h3>{t.contact.trust}</h3>
              <p>{t.contact.reply}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
