const LimitResidenceUploadPage = ({ onBack, onNext }) => (
  <main className="limit-residence-page">
    <button type="button" className="limit-residence-back" onClick={onBack} aria-label="Back to account limits">←</button>

    <h1>Upload proof of residence</h1>
    <p>You are required to upload a proof of residence to proceed</p>

    <label className="limit-residence-dropzone">
      <input type="file" accept="image/*,.pdf" />
      <span className="limit-residence-icon">▱</span>
      <strong>Click to Upload or drag and drop</strong>
      <small>(Max. File size: 25 MB)</small>
    </label>

    <button type="button" className="limit-residence-next" onClick={onNext}>Next</button>
  </main>
)

export default LimitResidenceUploadPage
