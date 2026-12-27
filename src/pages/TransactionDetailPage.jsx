const TransactionDetailPage = ({ onBack, homeLabel = false }) => (
  <main className="transaction-detail-page">
    <header className="transaction-detail-header">
      <button type="button" className="transaction-detail-back" onClick={onBack} aria-label={homeLabel ? 'Go home' : 'Back to transactions'}>
        ← {homeLabel && <span>Go home</span>}
      </button>
      <div>
        <h1>500 UK Sent</h1>
        <p>Transfer to Musa Ibrahim</p>
      </div>
    </header>

    <div className="transaction-detail-content">
      <section className="transaction-detail-card">
        <div className="detail-row"><span>Reference No</span><strong>89576893495693334</strong></div>
        <div className="detail-row"><span>Status</span><strong className="detail-success">Successful</strong></div>
        <div className="detail-row"><span>Transaction date</span><strong>29th August, 2024</strong></div>
        <div className="detail-row"><span>Recipient</span><strong>Musa Ibrahim</strong></div>
        <div className="detail-row"><span>Amount sent</span><strong>500 UK</strong></div>
        <div className="detail-row"><span>Completed on</span><strong>24th August, 2024, 9.00am</strong></div>
        <div className="detail-row"><span>Fee</span><strong>0</strong></div>
        <div className="detail-row"><span>Payment method</span><strong>Bank transfer</strong></div>
      </section>

      <section className="transaction-detail-card receiver-card">
        <h2>Receiver details</h2>
        <div className="detail-row"><span>Amount received</span><strong>NGN 850,000</strong></div>
        <div className="detail-row"><span>Bank name</span><strong>United Bank For Africa</strong></div>
        <div className="detail-row"><span>Account number</span><strong>2345789xxx</strong></div>
      </section>

      {homeLabel && (
        <div className="transaction-detail-actions">
          <button type="button" className="download-pdf-button">Download PDF</button>
          <button type="button" className="share-pdf-button">Share PDF</button>
        </div>
      )}
    </div>
  </main>
)

export default TransactionDetailPage
