import { useState } from 'react'

const AccountLimitsPage = ({ onProceed }) => {
  const [showModal, setShowModal] = useState(false)

  return (
  <>
  <section className="account-limits-page">
    <h1>Account limits</h1>

    <h2>Current limits</h2>
    <div className="account-limits-card">
      <div className="account-limit-values">
        <div><span>Daily limit</span><strong>20,000 UK</strong></div>
        <div><span>Yearly limit</span><strong>1,000,000 UK</strong></div>
      </div>
      <button type="button" className="increase-limits-button" onClick={() => setShowModal(true)}>Increase Limits</button>
    </div>
  </section>

  {showModal && (
    <div className="limits-modal-backdrop" role="presentation">
      <form className="limits-modal" onSubmit={(event) => { event.preventDefault(); setShowModal(false); onProceed() }}>
        <label htmlFor="limitReason">Reason for request</label>
        <select id="limitReason" defaultValue="">
          <option value="" disabled>-Select-</option>
          <option>Higher monthly transfers</option>
          <option>Business expansion</option>
          <option>Regular international payments</option>
        </select>

        <label htmlFor="limitAmount">Enter limit</label>
        <input id="limitAmount" type="text" />

        <button type="submit" className="limits-modal-submit">Proceed</button>
      </form>
    </div>
  )}
  </>
  )
}

export default AccountLimitsPage
