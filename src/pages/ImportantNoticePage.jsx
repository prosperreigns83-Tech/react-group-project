const ImportantNoticePage = ({ onDone }) => (
  <main className="important-notice-page">
    <section className="important-notice-content">
      <h1>Important Notice!</h1>

      <p>
        To complete transfer, payment must come from sender's account only.<br />
        Please transfer funds directly to your Frica Xchange unique bank account as shown below
      </p>

      <div className="important-notice-reference">
        Your transaction reference number is <strong>89576893495693334</strong>
      </div>

      <div className="important-notice-bank">
        <div><span>Account name:</span> <strong>kabir Akinola</strong></div>
        <div><span>Account number:</span> <strong>9067422455</strong></div>
      </div>

      <button type="button" className="important-notice-done" onClick={onDone}>Done</button>
    </section>
  </main>
)

export default ImportantNoticePage
