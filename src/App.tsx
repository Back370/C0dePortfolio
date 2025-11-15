import './App.css';
import C0deLogoSVG from './components/C0deLogoSVG';
import { minidenticon } from 'minidenticons';

function App() {
  const portfolios = [
    { id: 1, name: 'Asa', type: 'SerendiCode', url: 'https://www.serendicode.com/' },
    { id: 2, name: 'Back', type: 'Back Portfolio', url: 'https://back-portfolio-phi.vercel.app/'},
    { id: 3, name: 'hayashun', type: 'ポートフォリオ', url: 'https://global-dead-2cd.notion.site/2ab7c3a13b458084ad68d8ffeaa67abc?source=copy_link'},
    { id: 4, name: 'h_ryo', type: 'ryohamag', url: 'https://github.com/ryohamag'},
    { id: 5, name: 'kazu', type: 'uzak0209 - Portfolio', url: 'https://portfolio-hmkn.vercel.app/'},
  ];

  const handleCardClick = (portfolio: typeof portfolios[0]) => {
    if (portfolio.url) {
      window.open(portfolio.url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-text">
          <span className="highlight-letter">O</span>UR <span className="highlight-letter">P</span>ORTFOLIO
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            COde部員たちの<br />
            ポートフォリオを<br />
            お楽しみください
          </h1>
          <p className="hero-subtitle">
            Enjoy the portfolios of the COde members.
          </p>
        </div>
        <div className="hero-logo">
          <C0deLogoSVG className="code-logo" />
        </div>
      </section>

      {/* Portfolios Section */}
      <section className="portfolios">
        <h2 className="portfolios-title">Portfolios</h2>
        <p className="portfolios-description">
          初めて作ったアプリケーションであったり、過去に作ったアプリなどいろんなタイプのポートフォリオがあるよ!
        </p>

        <div className="portfolio-grid">
          {portfolios.map((portfolio) => {
            const svgURI = 'data:image/svg+xml;utf8,' + encodeURIComponent(minidenticon(portfolio.name, 50, 50));

            return (
              <div
                key={portfolio.id}
                className="portfolio-card"
                onClick={() => handleCardClick(portfolio)}
                style={{
                  cursor: portfolio.url ? 'pointer' : 'default',
                  backgroundImage: `url("${svgURI}")`,
                  backgroundSize: '100% 100%',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                <div className="portfolio-tag">{portfolio.type}</div>
                <div className="portfolio-info">
                  <div className="portfolio-avatar"></div>
                  <span className="portfolio-name">Click !!</span>
                </div>
                <div className="portfolio-footer">{portfolio.name}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <div className="cta-character">
            <div className="character-body">
              <div className="character-face">
                <div className="character-eyes">
                  <div className="eye"></div>
                  <div className="eye"></div>
                </div>
              </div>
            </div>
            <div className="character-glow"></div>
          </div>
          <div className="cta-text">
            <p className="cta-message">
              COdeに興味のある方は<br />
              下のボタンをタップしてね
            </p>
            <button
              className="cta-button"
              onClick={() => window.open('https://c0de-web.club.nitech.ac.jp/', '_blank', 'noopener,noreferrer')}
            >
              Get COde Info
            </button>
          </div>
        </div>
        <div className="cta-decoration">
          <div className="star-burst"></div>
        </div>
      </section>
    </div>
  );
}

export default App;
