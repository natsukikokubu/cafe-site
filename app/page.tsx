import { site } from "@/data/site";

const yen = (n: number) => `¥${n.toLocaleString("ja-JP")}`;

export default function Home() {
  return (
    <>
      <header className="header">
        <a href="#top" className="logo">{site.name}</a>
        <nav className="nav">
          <a href="#concept">コンセプト</a>
          <a href="#menu">メニュー</a>
          <a href="#access">アクセス</a>
        </nav>
      </header>

      <main id="top">
        {/* ヒーロー */}
        <section className="hero">
          <div className="hero-inner">
            <p className="hero-eyebrow">Cafe &amp; Bar</p>
            <h1 className="hero-title">{site.tagline}</h1>
            <p className="hero-lead">{site.description}</p>
            <a href="#access" className="button">営業時間・アクセス</a>
          </div>
        </section>

        {/* コンセプト */}
        <section id="concept" className="section">
          <div className="container concept">
            <div>
              <h2 className="section-title">{site.concept.title}</h2>
              {site.concept.body.map((p, i) => (
                <p key={i} className="concept-text">{p}</p>
              ))}
            </div>
            <div
              className="concept-image"
              style={{ backgroundImage: `url(${site.concept.image})` }}
              role="img"
              aria-label="店内の様子"
            />
          </div>
        </section>

        {/* メニュー */}
        <section id="menu" className="section section-alt">
          <div className="container">
            <h2 className="section-title">メニュー</h2>
            <div className="menu-grid">
              {site.menu.map((group) => (
                <div key={group.category} className="menu-group">
                  <h3 className="menu-category">{group.category}</h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item.name} className="menu-item">
                        <span className="menu-name">
                          {item.name}
                          {"note" in item && item.note && (
                            <small className="menu-note">{item.note}</small>
                          )}
                        </span>
                        <span className="menu-dots" aria-hidden />
                        <span className="menu-price">{yen(item.price)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="menu-footnote">{site.menuNote}</p>
          </div>
        </section>

        {/* 営業時間・アクセス */}
        <section id="access" className="section">
          <div className="container access">
            <div>
              <h2 className="section-title">営業時間・アクセス</h2>
              <dl className="info">
                {site.hours.map((h) => (
                  <div key={h.label} className="info-row">
                    <dt>{h.label}</dt>
                    <dd>{h.value}</dd>
                  </div>
                ))}
                <div className="info-row">
                  <dt>住所</dt>
                  <dd>{site.access.address}</dd>
                </div>
                <div className="info-row">
                  <dt>最寄駅</dt>
                  <dd>{site.access.station}</dd>
                </div>
                <div className="info-row">
                  <dt>電話</dt>
                  <dd>
                    <a href={`tel:${site.access.tel.replace(/[^\d]/g, "")}`}>
                      {site.access.tel}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
            <div className="map">
              <iframe
                src={site.access.mapEmbedUrl}
                title="地図"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        {site.instagram && (
          <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="footer-instagram">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="4.5" />
              <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            Instagram
          </a>
        )}
        <p>© {new Date().getFullYear()} {site.name}</p>
      </footer>
    </>
  );
}
