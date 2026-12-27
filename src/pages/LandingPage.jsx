import React, { useState } from 'react'

const FeatureIcon = ({ type }) => {
  const icons = { fast: '⚡', rates: '📈', secure: '🛡' }
  return <div className="feature-icon" aria-hidden="true">{icons[type]}</div>
}

const countries = [
  'Nigeria', 'Algeria', 'United Kingdom', 'Argentina', 'Bangladesh', 'Brazil', 'Canada',
  'Kenya', 'USA', 'Australia', 'Kenya', 'Ghana', 'UAE', 'Ethiopia', 'France', 'Greece',
  'Morocco', 'Nepal', 'Sri Lanka', 'Tongo', 'Samoa',
]

const LandingPage = ({ onLogin, onRegister }) => {
  const [fromAmount, setFromAmount] = useState('1000')
  const [fromCurrency, setFromCurrency] = useState('EUR')
  const [toCurrency, setToCurrency] = useState('NGN')

  return (
    <div className="landing-page">
      <header className="hero-section">
        <nav className="nav">
          <div className="logo">Logo</div>
          <div className="nav-actions">
            <button className="nav-button login" onClick={onLogin}>Login</button>
            <button className="nav-button register" onClick={onRegister}>Register</button>
          </div>
        </nav>
        <div className="hero-content">
          <div className="hero-copy">
            <h1>Send Money<br /><span>without</span> Borders</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Vivamus eros tortor, consectetur eget libero non, condimentum sagittis mauris. Ut vulputate euismod neque. Proin eget nibh.</p>
          </div>
          <div className="transfer-card">
            <div className="rate-row"><label>Rate</label><strong className="rate">$1.00 US (0.0001% fee)</strong></div>
            <div className="field-group">
              <label>You send</label>
              <div className="amount-field">
                <input value={fromAmount} onChange={(event) => setFromAmount(event.target.value)} aria-label="Amount to send" />
                <button className="currency-select" onClick={() => setFromCurrency(fromCurrency === 'EUR' ? 'GBP' : 'EUR')}>
                  <span className="flag">🇪🇺</span>{fromCurrency}<span className="chevron">⌄</span>
                </button>
              </div>
            </div>
            <div className="field-group">
              <label>Recipient gets</label>
              <div className="amount-field">
                <input value="7000" readOnly aria-label="Recipient amount" />
                <button className="currency-select" onClick={() => setToCurrency(toCurrency === 'NGN' ? 'USD' : 'NGN')}>
                  <span className="flag">🇳🇬</span>{toCurrency}<span className="chevron">⌄</span>
                </button>
              </div>
            </div>
            <div className="balance-row"><span><span className="balance-dot red-dot" />Charges</span><strong>$0</strong></div>
            <div className="balance-row"><span><span className="balance-dot green-dot" />Total</span><strong>$0.00</strong></div>
            <button className="send-button">Send <span>➤</span></button>
          </div>
        </div>
      </header>

      <section className="features-section">
        <h2>Why choose Frica Xchange</h2>
        <div className="features-grid">
          <article className="feature-card"><FeatureIcon type="fast" /><h3>Extremely Fast</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor, consectetur eget libero.</p></article>
          <article className="feature-card"><FeatureIcon type="rates" /><h3>Unbeatable Rates</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor, consectetur eget libero.</p></article>
          <article className="feature-card"><FeatureIcon type="secure" /><h3>Secure &amp; Regulated</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor, consectetur eget libero.</p></article>
        </div>
      </section>

      <section className="register-banner">
        <div className="register-overlay"><h2>We are closer than you think</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor, consectetur eget libero non condimentum.</p><button className="register-banner-button">Register <span>→</span></button></div>
      </section>

      <section className="how-section">
        <h2>How Does It Work?</h2>
        <div className="steps-grid">
          {[
            ['✚', 'Sign Up'], ['✓', 'Get yourself\nverified'], ['+', 'Add a\nbeneficiary'], ['➤', 'Send money'],
          ].map(([icon, title]) => (
            <article className="step-card" key={title}>
              <div className="step-icon">{icon}</div>
              <h3>{title.split('\n').map((line, index) => <React.Fragment key={line}>{index > 0 && <br />}{line}</React.Fragment>)}</h3>
              <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor.</p>
            </article>
          ))}
        </div>
      </section>

      <section className="countries-section">
        <h2>Countries we send to</h2>
        <div className="countries-grid">
          {countries.map((country, index) => <span className="country" key={`${country}-${index}`}><i />{country}</span>)}
        </div>
      </section>

      <section className="distance-section">
        <div className="distance-art" aria-hidden="true"><div className="coin coin-one">$</div><div className="coin coin-two">$</div><div className="person person-one">🧑</div><div className="person person-two">🧑</div></div>
        <div className="distance-copy"><h2><span>Distance</span> shouldn’t<br />stand between you and<br />your money</h2><div className="stats-grid"><div><strong>40+</strong><span>Countries</span></div><div><strong>10K+</strong><span>Customers</span></div><div><strong>100K+</strong><span>Completed transactions</span></div></div></div>
      </section>

      <section className="speed-section"><div className="speed-copy"><p>We are the fastest way to</p><strong>send money abroad</strong></div><button className="register-banner-button">Register <span>→</span></button></section>

      <section className="news-section">
        <h2>News &amp; FAQ</h2>
        <div className="news-layout">
          <div className="news-grid">{[0, 1].map((item) => <article className="news-card" key={item}><div className="news-image" /><div className="news-content"><h3>Nigerian Naira reduces<br />it’s value...</h3><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor.</p></div></article>)}</div>
          <div className="faq-list"><details open><summary>How do I create an account? <span>⌃</span></summary><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor, consectetur eget libero non, condimentum.</p></details><details><summary>How do I reset my password? <span>⌄</span></summary></details><details><summary>How do I change my personal details? <span>⌄</span></summary></details><details><summary>How do I contact support staff? <span>⌄</span></summary></details></div>
        </div>
      </section>

      <section className="app-section">
        <div className="app-copy"><h2>Get the app</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus eros tortor consectetur eget libero non, condimentum sagittis mauris.</p><div className="store-buttons"><button><span className="store-icon">●</span><small>Download on the</small><strong>App Store</strong></button><button><span className="play-icon">▶</span><small>GET IT ON</small><strong>Google Play</strong></button></div></div>
        <div className="app-art" aria-hidden="true"><div className="person-card">🧑</div><div className="phone"><span>⌁</span></div><div className="orange-orbit" /></div>
      </section>
    </div>
  )
}

export default LandingPage
