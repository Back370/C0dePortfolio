import './App.css';
import C0deLogoSVG from './components/C0deLogoSVG';

function App() {
  const portfolios = [
    { id: 1, name: 'COde 1', type: 'Back Portfolio' },
    { id: 2, name: 'COde 2', type: 'Back Portfolio' },
    { id: 3, name: 'COde 3', type: 'Back Portfolio' },
    { id: 4, name: 'COde 4', type: 'Back Portfolio' },
    { id: 5, name: 'COde 5', type: 'Back Portfolio' },
  ];

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-text">OUR PORTFOLIO</div>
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
          初めて作ったアプリケーションであったり過去に作ったアプリなどいろんなタイプのポートフォリオがあるよ!
        </p>

        <div className="portfolio-grid">
          {portfolios.map((portfolio) => (
            <div key={portfolio.id} className="portfolio-card">
              <div className="portfolio-tag">{portfolio.type}</div>
              <div className="portfolio-info">
                <div className="portfolio-avatar"></div>
                <span className="portfolio-name">Click !!</span>
              </div>
              <div className="portfolio-footer">Back</div>
            </div>
          ))}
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
            <button className="cta-button">Get COde Info</button>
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
