const LimitUnderReviewPage = ({ onGoHome }) => (
  <main className="limit-under-review-page">
    <button type="button" className="limit-under-review-home" onClick={onGoHome}>← <span>Go home</span></button>

    <section className="limit-under-review-content">
      <div className="limit-under-review-icon">↻</div>
      <h1>Limit increase under review</h1>
      <p>Your request to upgrade account limits is currently<br />being processed. Please check back later</p>
    </section>
  </main>
)

export default LimitUnderReviewPage
