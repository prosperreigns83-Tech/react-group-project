

const PassportPhotoPage = ({ onBack, onNext }) => (
  <main className="photo-page">
    <button className="upload-back-logo" type="button" onClick={onBack}>Logo</button>
    <div className="upload-stepper">
      <div className="register-step completed"><b>✓</b><span>Sign up</span></div>
      <i />
      <div className="register-step completed"><b>✓</b><span>Verify Email</span></div>
      <i />
      <div className="register-step active"><b>3</b><span>Upload credentials</span></div>
    </div>

    <section className="photo-form">
      <h1>Take a passport photograph</h1>
      <button type="button" className="photo-capture" aria-label="Take passport photograph">
        <span />
      </button>
      <button type="button" className="next-button photo-next" onClick={onNext}>Next</button>
    </section>
  </main>
)

export default PassportPhotoPage
