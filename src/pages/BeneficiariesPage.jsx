const BeneficiariesPage = ({ onAdd }) => (
  <section className="beneficiaries-page">
    <div className="beneficiaries-heading">
      <h1>Beneficiary</h1>
      <button type="button" className="add-beneficiary-button" onClick={onAdd}><span>♙</span> Add Beneficiary</button>
    </div>

    <label className="beneficiary-search">
      <span>Search</span>
      <input type="search" />
      <b>⌕</b>
    </label>

    <div className="beneficiary-table-wrap">
      <table className="beneficiary-table">
        <thead>
          <tr>
            <th>Account name</th>
            <th>Country</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {['John Sweed', 'John Swcad', 'John Sweed', 'John Sweed'].map((name, index) => (
            <tr key={`${name}-${index}`}>
              <td>{name}</td>
              <td><span className="beneficiary-country">🇳🇬</span> Naira</td>
              <td className="beneficiary-actions"><button type="button">View</button><button type="button">Delete</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </section>
)

export default BeneficiariesPage
