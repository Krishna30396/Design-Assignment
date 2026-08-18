import "./sections.css";

/** Presentational renderers for each `kind` in templates.js. Kept data-driven
 * so Template A / B reuse the same layout primitives while differing in
 * content, order and purpose (spec §18 structural-difference requirement). */
export default function WebsiteSection({ def }) {
  switch (def.kind) {
    case "hero":
    case "hero-narrative":
      return (
        <div className={`sitesec sitesec--${def.kind}`}>
          {def.eyebrow && <span className="sitesec__eyebrow">{def.eyebrow}</span>}
          <h2 className="sitesec__title">{def.title}</h2>
          <p className="sitesec__body">{def.body}</p>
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
                <div className="sitesec__card-img" />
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
          {def.eyebrow && <span className="sitesec__eyebrow">{def.eyebrow}</span>}
          <h3 className="sitesec__title">{def.title}</h3>
          <p className="sitesec__body">{def.body}</p>
        </div>
      );

    case "proof":
    case "testimonials":
      return (
        <div className={`sitesec sitesec--${def.kind}`}>
          <p className="sitesec__quote">{def.quote}</p>
          <p className="sitesec__author">{def.author}</p>
        </div>
      );

    case "editorial":
      return (
        <div className="sitesec sitesec--editorial">
          <h3 className="sitesec__title" style={{ fontSize: 22 }}>
            {def.title}
          </h3>
          <div className="sitesec__list">
            {def.items.map((i) => (
              <div className="sitesec__list-item" key={i}>
                {i}
              </div>
            ))}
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
            {def.items.map((p) => (
              <div className="sitesec__card" key={p}>
                <div className="sitesec__card-img" />
                <div className="sitesec__card-name">{p}</div>
              </div>
            ))}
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

    case "cta-band":
    case "newsletter":
    case "consult":
      return (
        <div className="sitesec sitesec--cta-band">
          <h3 className="sitesec__title" style={{ fontSize: 26 }}>
            {def.title}
          </h3>
          <p className="sitesec__body">{def.body}</p>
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

    default:
      return null;
  }
}
