const ProofOfResidencePage = ({ onBack, onNext }) => (
  <main className="proof-page">
    <button className="upload-back-logo" type="button" onClick={onBack}>Logo</button>

    <div className="upload-stepper">
      <div className="register-step completed"><b>✓</b><span>Sign up</span></div>
      <i />
      <div className="register-step completed"><b>✓</b><span>Verify Email</span></div>
      <i />
      <div className="register-step active"><b>3</b><span>Upload credentials</span></div>
    </div>

    <section className="proof-form">
      <h1>Upload proof of residence</h1>
      <p>Please upload a document that proves where you reside</p>

      <label className="proof-dropzone">
        <input type="file" accept="image/*,.pdf" />
        <span className="proof-upload-icon">⤓</span>
        <strong>Click to Upload or drop and drag</strong>
        <small>Max file size: 25 MB</small>
      </label>

      <button type="button" className="next-button proof-next" onClick={onNext}>Next</button>
    </section>
  </main>
)

export default ProofOfResidencePage
