

const VerifyEmailPage = ({ onBack, onNext }) => (
  <main className="verify-page">
    <aside className="register-aside">
      <div className="register-tagline">
        <p>The fastest way to</p>
        <strong>send money abroad</strong>
      </div>
      <div className="register-logo">Logo</div>
    </aside>

    <section className="verify-content">
      <button className="register-back" type="button" onClick={onBack}>Logo</button>
      <div className="verify-stepper">
        <div className="register-step completed"><b>✓</b><span>Sign up</span></div>
        <i />
        <div className="register-step active"><b>2</b><span>Verify Email</span></div>
        <i />
        <div className="register-step"><b>3</b><span>Upload credentials</span></div>
      </div>

      <div className="verify-form">
        <h1>Verify Email</h1>
        <div className="verify-art" aria-hidden="true">
          <div className="phone-card"><span className="phone-check">✓</span></div>
          <div className="verify-cloud cloud-one" />
          <div className="verify-cloud cloud-two" />
          <div className="verify-cloud cloud-three" />
          <div className="verify-person">🧑🏾</div>
        </div>
        <p className="verify-message">
          We've sent an Email to you <strong>Abrahamidoh@gmail.com.</strong><br />
          Please check your inbox to verify
        </p>
        <button type="button" className="next-button verify-next" onClick={onNext}>Next</button>
      </div>
    </section>
  </main>
)

export default VerifyEmailPage
