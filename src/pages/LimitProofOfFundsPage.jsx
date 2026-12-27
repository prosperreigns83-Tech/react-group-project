const LimitProofOfFundsPage = ({ onBack, onNext }) => (
  <main className="limit-funds-page">
    <button type="button" className="limit-funds-back" onClick={onBack} aria-label="Back to proof of residence">←</button>

    <h1>Upload proof of funds</h1>
    <p>
      You are required to provide a proof of the source of your funds<br />
      for security purposes. Upload a bank statement or bank letter
    </p>

    <label className="limit-funds-dropzone">
      <input type="file" accept="image/*,.pdf" />
      <span className="limit-funds-icon">▱</span>
      <strong>Click to Upload or drag and drop</strong>
      <small>(Max. File size: 25 MB)</small>
    </label>

    <button type="button" className="limit-funds-next" onClick={onNext}>Next</button>
  </main>
)

export default LimitProofOfFundsPage
