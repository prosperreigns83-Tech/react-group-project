const AddBeneficiaryPage = ({ onBack, onSubmit }) => (
  <main className="add-beneficiary-page">
    <button type="button" className="add-beneficiary-back" onClick={onBack} aria-label="Back to beneficiaries">←</button>

    <h1>Add a beneficiary</h1>

    <form className="add-beneficiary-form" onSubmit={(event) => { event.preventDefault(); onSubmit() }}>
      <h2>Bank Account Details</h2>

      <div className="add-beneficiary-grid">
        <div className="beneficiary-field">
          <label htmlFor="beneficiaryAccountName">Account name</label>
          <input id="beneficiaryAccountName" />
        </div>

        <div className="beneficiary-field">
          <label htmlFor="beneficiaryBank">Bank</label>
          <select id="beneficiaryBank" defaultValue="">
            <option value="" disabled>-select-</option>
            <option>United Bank For Africa</option>
            <option>First Bank</option>
            <option>Access Bank</option>
          </select>
        </div>

        <div className="beneficiary-field">
          <label htmlFor="beneficiaryAccountNumber">Account number</label>
          <input id="beneficiaryAccountNumber" />
        </div>

        <div className="beneficiary-field">
          <label htmlFor="beneficiaryBankLocation">Bank location</label>
          <input id="beneficiaryBankLocation" />
        </div>
      </div>

      <p className="beneficiary-warning">
        Please enter the correct beneficiary account information to prevent potential delays in the transaction process
      </p>

      <button type="submit" className="add-beneficiary-submit">Add beneficiary</button>
    </form>
  </main>
)

export default AddBeneficiaryPage
