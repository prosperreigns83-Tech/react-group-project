

const UploadCredentialsPage = ({ onBack, onNext }) => (
  <main className="upload-page">
    <button className="upload-back-logo" type="button" onClick={onBack}>Logo</button>
    <div className="upload-stepper">
      <div className="register-step completed"><b>✓</b><span>Sign up</span></div>
      <i />
      <div className="register-step completed"><b>✓</b><span>Verify Email</span></div>
      <i />
      <div className="register-step active"><b>3</b><span>Upload credentials</span></div>
    </div>

    <form className="upload-form" onSubmit={(event) => { event.preventDefault(); onNext() }}>
      <h1>Upload a valid ID</h1>
      <p className="upload-description">Please upload a valid National Identification card,<br />driver's license or voter card</p>

      <label className="upload-dropzone">
        <input type="file" accept="image/*,.pdf" />
        <span className="upload-icon">⤓</span>
        <strong>Click to Upload a files and drop</strong>
        <small>Max file size: 25 MB</small>
      </label>

      <div className="upload-grid">
        <div className="upload-field">
          <label htmlFor="idType">Valid ID type</label>
          <select id="idType" defaultValue="">
            <option value="" disabled>Select</option>
            <option>National ID card</option>
            <option>Driver's license</option>
            <option>Voter card</option>
            <option>Passport</option>
          </select>
        </div>
        <div className="upload-field">
          <label htmlFor="serialNumber">Serial no</label>
          <input id="serialNumber" />
        </div>
        <div className="upload-field">
          <label htmlFor="expiryDate">Expiry date</label>
          <input id="expiryDate" placeholder="DD/MM/YYYY" />
        </div>
      </div>

      <button type="submit" className="next-button upload-next">Next</button>
    </form>
  </main>
)

export default UploadCredentialsPage
