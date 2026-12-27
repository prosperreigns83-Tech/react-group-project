const TransferSuccessfulPage = ({ onDone }) => (
  <main className="transfer-successful-page">
    <section className="transfer-successful-content">
      <div className="transfer-success-badge" aria-label="Transfer successful">
        <span>✓</span>
      </div>
      <h1>Transfer successful</h1>
      <p>
        Your transfer to Muhammad Ibrahim was successful<br />
        <button type="button">Click here</button> to view transaction details
      </p>
      <button type="button" className="transfer-success-done" onClick={onDone}>Done</button>
    </section>
  </main>
)

export default TransferSuccessfulPage
