import { useEffect, useState } from "react";
import EditableText from "../components/EditableText.jsx";
import "./sections.css";

/** Presentational renderers for each `kind` in templates.js. Kept data-driven
 * so Template A / B reuse the same layout primitives while differing in
 * content, order and purpose (spec §18 structural-difference requirement).
 *
 * `interactive` + `onEditField` enable on-canvas text editing (double-click
 * a title/body/quote to edit it in place). Both are only passed by the real
 * editor (Screen06Editor) — the read-only First Draft preview omits them, so
 * EditableText quietly renders as plain static text there. */
export default function WebsiteSection({ def, interactive = false, onEditField }) {
  const edit = interactive && onEditField ? (field) => (val) => onEditField(field, val) : null;

  switch (def.kind) {
    case "hero":
    case "hero-narrative":
      return (
        <div
          className={`sitesec sitesec--${def.kind}`}
          style={def.bgImage ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.35)), url(${def.bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center', color: '#ffffff' } : {}}
        >
          {def.eyebrow && (
            <EditableText
              as="span"
              className="sitesec__eyebrow"
              style={def.bgImage ? { color: 'rgba(255,255,255,0.9)' } : undefined}
              value={def.eyebrow}
              onCommit={edit && edit("eyebrow")}
            />
          )}
          <EditableText
            as="h2"
            className="sitesec__title"
            style={def.bgImage ? { color: '#ffffff' } : undefined}
            value={def.title}
            onCommit={edit && edit("title")}
          />
          <EditableText
            as="p"
            className="sitesec__body"
            style={def.bgImage ? { color: 'rgba(255,255,255,0.85)' } : undefined}
            value={def.body}
            onCommit={edit && edit("body")}
            multiline
          />
          {def.cta && <span className="sitesec__cta">{def.cta}</span>}
        </div>
      );

    case "nav-strip":
      return (
        <div className="sitesec sitesec--nav-strip">
          {def.items.map((i) => (
            <span key={i}>{i}</span>
          ))}
        </div>
      );

    case "featured":
    case "grid":
      return (
        <div className={`sitesec sitesec--tight sitesec--${def.kind}`}>
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__row">
            {(def.items || Array.from({ length: def.count || 4 })).map((it, i) => (
              <div className="sitesec__card" key={i}>
                <div className="sitesec__card-img">
                  {it?.image ? (
                    <img src={it.image} alt={it.name || "Product"} className="sitesec__img" />
                  ) : null}
                </div>
                <div className="sitesec__card-name">{it?.name || `Product ${i + 1}`}</div>
                {it?.price && <div className="sitesec__card-price">{it.price}</div>}
              </div>
            ))}
          </div>
        </div>
      );

    case "story":
    case "about":
      return (
        <div className={`sitesec sitesec--${def.kind}`}>
          {def.eyebrow && (
            <EditableText as="span" className="sitesec__eyebrow" value={def.eyebrow} onCommit={edit && edit("eyebrow")} />
          )}
          <EditableText as="h3" className="sitesec__title" value={def.title} onCommit={edit && edit("title")} />
          <EditableText as="p" className="sitesec__body" value={def.body} onCommit={edit && edit("body")} multiline />
          {def.image && (
            <div className="sitesec__media" style={{ marginTop: 24 }}>
              <img src={def.image} alt={def.title} className="sitesec__media-img" />
            </div>
          )}
        </div>
      );

    case "proof":
    case "testimonials":
      return (
        <div className={`sitesec sitesec--${def.kind}`}>
          <EditableText as="p" className="sitesec__quote" value={def.quote} onCommit={edit && edit("quote")} multiline />
          <EditableText as="p" className="sitesec__author" value={def.author} onCommit={edit && edit("author")} />
        </div>
      );

    case "editorial":
      return (
        <div className="sitesec sitesec--editorial">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__list">
            {def.items.map((item, idx) => {
              const title = typeof item === "string" ? item : item.title;
              const img = typeof item === "object" ? item.image : null;
              return (
                <div className="sitesec__list-item" key={idx}>
                  {img && <img src={img} alt={title} className="sitesec__editorial-img" />}
                  <div>{title}</div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case "services":
      return (
        <div className="sitesec sitesec--services">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__list">
            {def.items.map((s) => (
              <div className="sitesec__list-item" key={s.name}>
                {s.name}
                <small>{s.desc}</small>
              </div>
            ))}
          </div>
        </div>
      );

    case "projects":
      return (
        <div className="sitesec sitesec--tight sitesec--projects">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__row">
            {def.items.map((p, idx) => {
              const name = typeof p === "string" ? p : p.name;
              const desc = typeof p === "object" ? p.desc : null;
              const img = typeof p === "object" ? p.image : null;
              return (
                <div className="sitesec__card" key={idx}>
                  <div className="sitesec__card-img">
                    {img ? <img src={img} alt={name} className="sitesec__img" /> : null}
                  </div>
                  <div className="sitesec__card-name">{name}</div>
                  {desc && <div className="sitesec__card-price">{desc}</div>}
                </div>
              );
            })}
          </div>
        </div>
      );

    case "process":
      return (
        <div className="sitesec sitesec--process">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__steps">
            {def.steps.map((s) => (
              <div className="sitesec__step" key={s}>
                {s}
              </div>
            ))}
          </div>
        </div>
      );

    case "why":
      return (
        <div className="sitesec sitesec--why">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__list">
            {def.points.map((p) => (
              <div className="sitesec__list-item" key={p}>
                {p}
              </div>
            ))}
          </div>
        </div>
      );

    case "reviews":
      return (
        <div className="sitesec sitesec--reviews">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__review-row">
            {def.items.map((r, idx) => (
              <div className="sitesec__review-card" key={idx}>
                <div className="sitesec__review-stars" aria-hidden="true">
                  {"★".repeat(r.rating || 5)}
                  {"☆".repeat(5 - (r.rating || 5))}
                </div>
                <p className="sitesec__review-quote">“{r.quote}”</p>
                <div className="sitesec__review-author">{r.author}</div>
                {r.role && <div className="sitesec__review-role">{r.role}</div>}
              </div>
            ))}
          </div>
        </div>
      );

    case "cta-band":
    case "newsletter":
    case "consult":
      return (
        <div className="sitesec sitesec--cta-band">
          <EditableText as="h3" className="sitesec__title" style={{ fontSize: 26 }} value={def.title} onCommit={edit && edit("title")} />
          <EditableText as="p" className="sitesec__body" value={def.body} onCommit={edit && edit("body")} multiline />
          {def.cta && <span className="sitesec__cta">{def.cta}</span>}
        </div>
      );

    case "footer":
      return (
        <div className="sitesec sitesec--footer">
          {def.columns.map((c) => (
            <span key={c}>{c}</span>
          ))}
        </div>
      );

    case "contact":
      return (
        <div className="sitesec sitesec--contact">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
        </div>
      );

    case "nav-sticky":
      return <NavSticky def={def} />;

    case "hero-kenburns":
      return (
        <div className="sitesec sitesec--hero-kenburns">
          <div className="hero-kb__bg" style={{ backgroundImage: `url(${def.bgImage})` }} />
          <div className="hero-kb__scrim" />
          <div className="hero-kb__content">
            {def.eyebrow && (
              <EditableText as="span" className="hero-kb__eyebrow" value={def.eyebrow} onCommit={edit && edit("eyebrow")} />
            )}
            <EditableText as="h1" className="hero-kb__title" value={def.title} onCommit={edit && edit("title")} multiline />
            <EditableText as="p" className="hero-kb__body" value={def.body} onCommit={edit && edit("body")} multiline />
            {def.cta && <span className="hero-kb__cta">{def.cta} →</span>}
          </div>
        </div>
      );

    case "trust-strip":
      return (
        <div className="sitesec sitesec--trust-strip">
          {def.items.map((it, idx) => (
            <div className="trust-strip__item" key={it.text}>
              {idx > 0 && <span className="trust-strip__divider" aria-hidden="true" />}
              <span className="trust-strip__icon">{TRUST_ICONS[it.icon]}</span>
              <span className="trust-strip__text">{it.text}</span>
            </div>
          ))}
        </div>
      );

    case "category-grid":
      return (
        <div className="sitesec sitesec--category-grid">
          <div className="cat-grid__header">
            {def.eyebrow && <span className="sitesec__eyebrow">{def.eyebrow}</span>}
            <h3 className="sitesec__title" style={{ fontSize: 36 }}>
              {def.title}
            </h3>
          </div>
          <div className="cat-grid">
            {def.items.map((c, idx) => (
              <div className={`cat-grid__item ${idx < 2 ? "is-large" : ""}`} key={c.name}>
                <img src={c.image} alt={c.name} className="cat-grid__img" />
                <div className="cat-grid__overlay" />
                <div className="cat-grid__label">
                  <span className="cat-grid__name">{c.name}</span>
                  <span className="cat-grid__count">{c.count}</span>
                </div>
                <span className="cat-grid__arrow" aria-hidden="true">→</span>
              </div>
            ))}
          </div>
        </div>
      );

    case "product-grid-rich":
      return (
        <div className="sitesec sitesec--product-grid-rich">
          <div className="pgrid__header">
            {def.eyebrow && <span className="sitesec__eyebrow">{def.eyebrow}</span>}
            <h3 className="sitesec__title" style={{ fontSize: 36 }}>
              {def.title}
            </h3>
            {def.body && <p className="sitesec__body pgrid__subtitle">{def.body}</p>}
          </div>
          <div className="pgrid">
            {def.items.map((item) => (
              <ProductCard item={item} key={item.name} />
            ))}
          </div>
          <div className="pgrid__footer">
            <span className="sitesec__cta sitesec__cta--link">View All Products →</span>
          </div>
        </div>
      );

    case "lookbook-split":
      return (
        <div className="sitesec sitesec--lookbook">
          <div className="lookbook__media">
            <img src={def.image} alt={def.title} className="lookbook__img" />
          </div>
          <div className="lookbook__content">
            {def.eyebrow && (
              <EditableText as="span" className="sitesec__eyebrow lookbook__eyebrow" value={def.eyebrow} onCommit={edit && edit("eyebrow")} />
            )}
            <EditableText as="h3" className="lookbook__title" value={def.title} onCommit={edit && edit("title")} />
            <EditableText as="p" className="lookbook__body" value={def.body} onCommit={edit && edit("body")} multiline />
            {def.cta && <span className="lookbook__cta">{def.cta}</span>}
            {def.smallImages && (
              <div className="lookbook__small-row">
                {def.smallImages.map((src, i) => (
                  <img src={src} alt="" key={i} className="lookbook__small-img" />
                ))}
              </div>
            )}
          </div>
        </div>
      );

    case "reviews-photos":
      return (
        <div className="sitesec sitesec--reviews-photos">
          <div className="pgrid__header">
            {def.eyebrow && <span className="sitesec__eyebrow">{def.eyebrow}</span>}
            <h3 className="sitesec__title" style={{ fontSize: 36 }}>
              {def.title}
            </h3>
          </div>
          <div className="rphotos-row">
            {def.items.map((r, idx) => (
              <div className="rphoto-card" key={idx}>
                <div className="rphoto-card__stars" aria-hidden="true">
                  {"★".repeat(r.rating || 5)}
                  {"☆".repeat(5 - (r.rating || 5))}
                </div>
                <p className="rphoto-card__quote">“{r.quote}”</p>
                <div className="rphoto-card__who">
                  <img src={r.avatar} alt={r.name} className="rphoto-card__avatar" />
                  <div>
                    <div className="rphoto-card__name">{r.name}</div>
                    <div className="rphoto-card__meta">{r.location}</div>
                    <div className="rphoto-card__product">Bought: {r.product}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case "newsletter-inline":
      return (
        <div className="sitesec sitesec--newsletter-inline">
          {def.eyebrow && <span className="sitesec__eyebrow">{def.eyebrow}</span>}
          <EditableText as="h3" className="sitesec__title" style={{ fontSize: 32 }} value={def.title} onCommit={edit && edit("title")} />
          <EditableText as="p" className="sitesec__body newsletter-inline__body" value={def.body} onCommit={edit && edit("body")} multiline />
          <div className="newsletter-form">
            <input type="email" className="newsletter-form__input" placeholder="Enter your email address" readOnly />
            <button type="button" className="newsletter-form__btn">
              {def.cta}
            </button>
          </div>
          {def.privacy && <p className="newsletter-form__privacy">{def.privacy}</p>}
        </div>
      );

    case "footer-full":
      return (
        <div className="sitesec sitesec--footer-full">
          <div className="ffull-grid">
            <div className="ffull-brand">
              <div className="ffull-brand__logo">{def.brandName}</div>
              <p className="ffull-brand__tagline">{def.tagline}</p>
            </div>
            {def.columns.map((col) => (
              <div className="ffull-col" key={col.title}>
                <span className="ffull-col__title">{col.title}</span>
                {col.links.map((l) => (
                  <span className="ffull-col__link" key={l}>
                    {l}
                  </span>
                ))}
              </div>
            ))}
          </div>
          <div className="ffull-bottom">
            <span>{def.copyright}</span>
            <span className="ffull-payments">Visa · Mastercard · UPI · GPay</span>
          </div>
        </div>
      );

    default:
      return null;
  }
}

function NavSticky({ def }) {
  const [scrolled, setScrolled] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The full link row hides below the tablet breakpoint (sections.css) —
  // this button takes its place in the same flex slot so the header never
  // just goes empty/broken, and opens the same links as a dropdown instead.
  return (
    <div className="sitesec sitesec--nav-sticky-wrap">
      {!dismissed && def.announcement && (
        <div className="nav-announce">
          <span>{def.announcement}</span>
          <button type="button" className="nav-announce__close" onClick={() => setDismissed(true)} aria-label="Dismiss announcement">
            ×
          </button>
        </div>
      )}
      <nav className={`nav-sticky ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-sticky__logo">{def.logo}</div>
        <div className="nav-sticky__links">
          {def.links.map((l) => (
            <span className="nav-sticky__link" key={l}>
              {l}
            </span>
          ))}
        </div>
        <button
          type="button"
          className="nav-sticky__menu-btn"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
        <div className="nav-sticky__icons">
          <span className="nav-sticky__icon"><SearchIcon /></span>
          <span className="nav-sticky__icon"><UserIcon /></span>
          <span className="nav-sticky__icon nav-sticky__cart">
            <CartIcon />
            {def.cartCount > 0 && <span className="nav-sticky__cart-badge">{def.cartCount}</span>}
          </span>
        </div>
      </nav>
      {mobileOpen && (
        <div className="nav-sticky__mobile-menu">
          {def.links.map((l) => (
            <span className="nav-sticky__mobile-link" key={l} onClick={() => setMobileOpen(false)}>
              {l}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function ProductCard({ item }) {
  return (
    <div className="pcard">
      <div className="pcard__img-wrap">
        {item.badge && <span className={`pcard__badge ${item.badge === "Sale" ? "is-sale" : ""}`}>{item.badge}</span>}
        <img src={item.image} alt={item.name} className="pcard__img pcard__img--primary" />
        {item.image2 && <img src={item.image2} alt="" className="pcard__img pcard__img--secondary" aria-hidden="true" />}
        <span className="pcard__quick-add">Quick Add</span>
      </div>
      {item.colors && (
        <div className="pcard__swatches">
          {item.colors.map((c, i) => (
            <span key={i} className="pcard__swatch" style={{ background: c }} />
          ))}
        </div>
      )}
      <div className="pcard__name">{item.name}</div>
      <div className="pcard__price-row">
        <span className="pcard__price">{item.price}</span>
        {item.original && <span className="pcard__price-original">{item.original}</span>}
      </div>
      {item.rating && (
        <div className="pcard__rating">
          <span>
            {"★".repeat(item.rating)}
            {"☆".repeat(5 - item.rating)}
          </span>
          {item.reviewCount && <span className="pcard__rating-count">({item.reviewCount})</span>}
        </div>
      )}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="11" cy="11" r="7" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="9" cy="21" r="1" />
      <circle cx="19" cy="21" r="1" />
      <path d="M2 3h2l2.6 12.6a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L21 7H6" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="3" y1="7" x2="21" y2="7" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="17" x2="21" y2="17" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <line x1="5" y1="5" x2="19" y2="19" />
      <line x1="19" y1="5" x2="5" y2="19" />
    </svg>
  );
}

const TRUST_ICONS = {
  thread: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="9" />
      <path d="M7 12c2 2 8 2 10 0M7 8c2 2 8 2 10 0M7 16c2 2 8 2 10 0" />
    </svg>
  ),
  truck: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="1" y="7" width="14" height="9" />
      <path d="M15 10h4l3 3v3h-7z" />
      <circle cx="6" cy="18" r="1.6" />
      <circle cx="17" cy="18" r="1.6" />
    </svg>
  ),
  return: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <polyline points="3 4 3 9 8 9" />
    </svg>
  ),
  leaf: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M4 20c8 0 16-8 16-16-8 0-16 8-16 16Z" />
      <path d="M4 20c0-4 3-9 8-12" />
    </svg>
  ),
};
