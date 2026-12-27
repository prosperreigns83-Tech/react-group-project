import { useState } from 'react'

const TransferReviewPage = ({ onBack, onPinNext }) => {
  const [showPinModal, setShowPinModal] = useState(false)

  const handlePinChange = (index, event) => {
    const value = event.currentTarget.value.replace(/[^0-9]/g, '').slice(-1)
    event.currentTarget.value = value

    if (value && index < 3) {
      event.currentTarget.parentElement.querySelectorAll('input')[index + 1].focus()
    }
  }

  const handlePinKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !event.currentTarget.value && index > 0) {
      event.currentTarget.parentElement.querySelectorAll('input')[index - 1].focus()
    }
  }

  return (
  <>
  <main className="transfer-review-page">
    <button type="button" className="transfer-review-back" onClick={onBack} aria-label="Back to home">←</button>

    <h1>Review</h1>

    <section className="transfer-review-card">
      <div className="transfer-review-row"><span>Reference No</span><strong>89576893495693334</strong></div>
      <div className="transfer-review-row"><span>Transaction date</span><strong>28th August, 2024</strong></div>
      <div className="transfer-review-row"><span>Recipient</span><strong>Musa Ibrahim</strong></div>
      <div className="transfer-review-row"><span>Amount to send</span><strong>500 UK</strong></div>
      <div className="transfer-review-row"><span>Charges</span><strong>0</strong></div>
      <div className="transfer-review-row"><span>Payment method</span><strong>Bank transfer</strong></div>

      <h2>Receiver details</h2>
      <div className="transfer-review-row"><span>Account name</span><strong>Musa Mamman Ibrahim</strong></div>
      <div className="transfer-review-row"><span>Amount received</span><strong>NGN 850,000</strong></div>
      <div className="transfer-review-row"><span>Bank name</span><strong>United Bank for Africa</strong></div>
      <div className="transfer-review-row"><span>Account number</span><strong>2345789xxx</strong></div>

      <div className="review-notices">
        <label><input type="checkbox" defaultChecked /> <span><strong>Transaction will be completed upon payment confirmation.</strong> In our bank account, large first time transaction etc. From large over time. We will charge; please use the correct detail.</span></label>
        <label><input type="checkbox" defaultChecked /> <span><strong>Confirmation:</strong> The transfer is not a loan or personal account. Some small service transaction.</span></label>
        <label><input type="checkbox" defaultChecked /> <span><strong>Transaction to 8458.</strong> You must contact our support department. The transaction proof of source.</span></label>
      </div>

      <div className="transfer-review-actions">
        <button type="button" className="review-edit-button">Edit</button>
        <button type="button" className="review-payment-button" onClick={() => setShowPinModal(true)}>Make payment</button>
      </div>
    </section>
  </main>

  {showPinModal && (
    <div className="payment-pin-backdrop" role="presentation">
      <form className="payment-pin-modal" onSubmit={(event) => { event.preventDefault(); setShowPinModal(false); onPinNext() }}>
        <h2>Please enter your pin</h2>
        <div className="payment-pin-fields">
          {[0, 1, 2, 3].map((index) => (
            <input
              key={index}
              type="password"
              inputMode="numeric"
              maxLength="1"
              aria-label={`Payment PIN digit ${index + 1}`}
              onChange={(event) => handlePinChange(index, event)}
              onKeyDown={(event) => handlePinKeyDown(index, event)}
            />
          ))}
        </div>
        <button type="submit" className="payment-pin-next">Next</button>
      </form>
    </div>
  )}
  </>
  )
}

export default TransferReviewPage
