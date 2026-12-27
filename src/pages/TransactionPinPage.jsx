const TransactionPinPage = ({ onBack, onSubmit }) => {
  const handlePinChange = (index, event) => {
    const value = event.currentTarget.value.replace(/[^0-9]/g, '').slice(-1)
    event.currentTarget.value = value

    if (value && index < 3) {
      event.currentTarget.parentElement.querySelectorAll('input')[index + 1].focus()
    }
  }

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !event.currentTarget.value && index > 0) {
      event.currentTarget.parentElement.querySelectorAll('input')[index - 1].focus()
    }
  }

  return (
    <main className="transaction-pin-page">
      <button className="pin-back-logo" type="button" onClick={onBack}>Logo</button>
      <form
        className="transaction-pin-form"
        onSubmit={(event) => { event.preventDefault(); onSubmit() }}
      >
        <h1>Set Transaction Pin</h1>
        <label>Enter Pin</label>
        <div className="pin-fields">
          {[0, 1, 2, 3].map((index) => (
            <input
              key={index}
              type="password"
              inputMode="numeric"
              maxLength="1"
              aria-label={`PIN digit ${index + 1}`}
              onChange={(event) => handlePinChange(index, event)}
              onKeyDown={(event) => handleKeyDown(index, event)}
            />
          ))}
        </div>
        <button type="submit" className="next-button pin-submit">Submit</button>
      </form>
    </main>
  )
}

export default TransactionPinPage
