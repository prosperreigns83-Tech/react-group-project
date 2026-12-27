const TransactionHistoryPage = ({ onOpenDetail }) => (
  <section className="transaction-history">
    <h1>Transactions</h1>

    <div className="transaction-toolbar">
      <label className="transaction-search">
        <span>Search</span>
        <input type="search" />
        <b>⌕</b>
      </label>
      <button type="button" className="transaction-date">Select date <span>▣</span></button>
      <button type="button" className="transaction-filter">Filter <span>↕</span></button>
    </div>

    <div className="transaction-table-wrap">
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Reference</th>
            <th>Amount Sent</th>
            <th>Rate</th>
            <th>Channel</th>
            <th>Recipient</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 8 }).map((_, index) => (
            <tr key={index} onClick={index === 0 ? onOpenDetail : undefined} className={index === 0 ? 'clickable-transaction-row' : ''}>
              <td>6784567892302</td>
              <td>US 200</td>
              <td>1,700</td>
              <td>Bank transfer</td>
              <td>MUhammad Mukhtar</td>
              <td><span className="transaction-status">Successful</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
)

export default TransactionHistoryPage
