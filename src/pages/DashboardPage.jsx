import { useState } from 'react'
import TransactionHistoryPage from './TransactionHistoryPage.jsx'
import TransactionDetailPage from './TransactionDetailPage.jsx'
import TransferReviewPage from './TransferReviewPage.jsx'
import BeneficiariesPage from './BeneficiariesPage.jsx'
import AddBeneficiaryPage from './AddBeneficiaryPage.jsx'
import AccountLimitsPage from './AccountLimitsPage.jsx'
import LimitResidenceUploadPage from './LimitResidenceUploadPage.jsx'
import LimitProofOfFundsPage from './LimitProofOfFundsPage.jsx'
import LimitUnderReviewPage from './LimitUnderReviewPage.jsx'
import ProfilePage from './ProfilePage.jsx'
import ImportantNoticePage from './ImportantNoticePage.jsx'
import TransferSuccessfulPage from './TransferSuccessfulPage.jsx'

const DashboardPage = () => {
  const [activeView, setActiveView] = useState('home')
  const [showSendConfirmation, setShowSendConfirmation] = useState(false)
  const [showTransferDetails, setShowTransferDetails] = useState(false)
  const [showBeneficiaryPicker, setShowBeneficiaryPicker] = useState(false)
  const [selectedBeneficiary, setSelectedBeneficiary] = useState('')

  return (
  <main className="dashboard-page">
    <aside className="dashboard-sidebar">
      <div className="dashboard-logo">Logo</div>
      <nav className="dashboard-nav" aria-label="Dashboard navigation">
        <button className={`dashboard-nav-item ${activeView === 'home' ? 'active' : ''}`} type="button" onClick={() => setActiveView('home')}><span>⌂</span>Home</button>
        <button className={`dashboard-nav-item ${activeView === 'history' ? 'active' : ''}`} type="button" onClick={() => setActiveView('history')}><span>◷</span>Transaction History</button>
        <button className={`dashboard-nav-item ${activeView === 'beneficiaries' ? 'active' : ''}`} type="button" onClick={() => setActiveView('beneficiaries')}><span>♙</span>Beneficiaries</button>
        <button className={`dashboard-nav-item ${activeView === 'limits' ? 'active' : ''}`} type="button" onClick={() => setActiveView('limits')}><span>◇</span>Account limits</button>
        <button className={`dashboard-nav-item ${activeView === 'profile' ? 'active' : ''}`} type="button" onClick={() => setActiveView('profile')}><span>♙</span>Profile</button>
      </nav>
    </aside>

    <section className="dashboard-main">
      <header className="dashboard-header">
        <div />
        <div className="dashboard-profile">
          <div className="dashboard-avatar">KA</div>
          <span>Kolbir Akhola</span>
          <b>⌄</b>
          <button type="button" aria-label="Notifications"><span className="notification-dot">♟</span></button>
        </div>
      </header>

      {activeView === 'transfer-successful' ? (
        <TransferSuccessfulPage onDone={() => setActiveView('home')} />
      ) : activeView === 'important-notice' ? (
        <ImportantNoticePage onDone={() => setActiveView('transfer-successful')} />
      ) : activeView === 'transfer-review' ? (
        <TransferReviewPage
          onBack={() => setActiveView('home')}
          onPinNext={() => setActiveView('important-notice')}
        />
      ) : activeView === 'detail-home' ? (
        <TransactionDetailPage
          onBack={() => setActiveView('home')}
          homeLabel
        />
      ) : activeView === 'profile' ? (
        <ProfilePage />
      ) : activeView === 'limit-under-review' ? (
        <LimitUnderReviewPage onGoHome={() => setActiveView('home')} />
      ) : activeView === 'limit-funds' ? (
        <LimitProofOfFundsPage
          onBack={() => setActiveView('limit-residence')}
          onNext={() => setActiveView('limit-under-review')}
        />
      ) : activeView === 'limit-residence' ? (
        <LimitResidenceUploadPage
          onBack={() => setActiveView('limits')}
          onNext={() => setActiveView('limit-funds')}
        />
      ) : activeView === 'limits' ? (
        <AccountLimitsPage
          onProceed={() => setActiveView('limit-residence')}
        />
      ) : activeView === 'detail' ? (
        <TransactionDetailPage onBack={() => setActiveView('history')} />
      ) : activeView === 'add-beneficiary' ? (
        <AddBeneficiaryPage
          onBack={() => setActiveView('beneficiaries')}
          onSubmit={() => setActiveView('beneficiaries')}
        />
      ) : activeView === 'beneficiaries' ? (
        <BeneficiariesPage onAdd={() => setActiveView('add-beneficiary')} />
      ) : activeView === 'history' ? (
        <TransactionHistoryPage onOpenDetail={() => setActiveView('detail')} />
      ) : (
      <div className="dashboard-content">
        <div className="dashboard-left">
          <h1>Welcome</h1>
          <div className="dashboard-stats">
            <article><span className="stat-icon">↗</span><strong>20</strong><p>Transfers made</p></article>
            <article><span className="stat-icon">≡</span><strong>5</strong><p>Beneficiaries</p></article>
          </div>

          <section className="recent-transfers">
            <h2>Recent transfers</h2>
            {[
              ['Elizabeth Moses', 'NGN 650,000'],
              ['Aisha Ibrahim', 'NGN 350,000'],
              ['Muritala Mukhtar', 'NGN 850,000'],
            ].map(([name, amount], index) => (
              <article
                className="transfer-row"
                key={name}
                onClick={index === 0 ? () => setActiveView('detail-home') : undefined}
                role={index === 0 ? 'button' : undefined}
              >
                <span className={`transfer-avatar transfer-avatar-${index}`}>{index === 0 ? 'EM' : index === 1 ? 'AI' : 'MM'}</span>
                <strong>{name}</strong>
                <span className="transfer-amount"><b>🇳🇬</b> {amount}</span>
                <span className="transfer-success">Successful</span>
                <button type="button">View</button>
              </article>
            ))}
          </section>

          <section className="limits-card">
            <h2>Current Limits</h2>
            <div className="limits-grid"><div><span>Daily limit</span><strong>20,000 UK</strong></div><div><span>Yearly limit</span><strong>1,000,000 UK</strong></div></div>
            <p>If you want higher limits, <button type="button" className="higher-limits-link" onClick={() => setActiveView('limits')}>temporarily or permanently, click here</button></p>
          </section>
        </div>

        <aside className="transfer-card-panel">
          <h2>Make a Transfer</h2>
          <label>You send</label>
          <div className="dashboard-amount"><input value="500" readOnly /><button type="button">🇬🇧 <b>UK</b> ⌄</button></div>

          <label>Payment method</label>
          <select defaultValue="Bank transfer"><option>Bank transfer</option><option>Debit card</option></select>

          <button
            type="button"
            className="recipient-picker-row"
            onClick={() => setShowBeneficiaryPicker(true)}
          >
            <span>{selectedBeneficiary || 'Select recipient'}</span>
            <b>⌄</b>
          </button>

          <div className="recipient-divider" />

          <label>Recipient gets</label>
          <div className="dashboard-amount recipient-select-row">
            <input value="850,000" readOnly />
            <button type="button" title={selectedBeneficiary || 'Select beneficiary'} onClick={() => setShowBeneficiaryPicker(true)}>🇳🇬 <b>NGN</b> ⌄</button>
          </div>

          <div className="dashboard-rate"><span><i />Rate</span><strong>1 UK = 1700 NGN</strong></div>
          <div className="dashboard-charge"><span><i />Charges</span><strong>0</strong></div>
          <button type="button" className="dashboard-send" onClick={() => setShowSendConfirmation(true)}>Send <span>➤</span></button>
        </aside>
      </div>
      )}

      {activeView === 'home' && showBeneficiaryPicker && (
        <div className="beneficiary-picker-backdrop" role="presentation" onClick={() => setShowBeneficiaryPicker(false)}>
          <div className="beneficiary-picker-modal" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="beneficiary-picker-close" onClick={() => setShowBeneficiaryPicker(false)}>×</button>
            <button type="button" className="beneficiary-picker-add" onClick={() => { setShowBeneficiaryPicker(false); setActiveView('add-beneficiary') }}>♙ Add Beneficiary</button>
            <label className="beneficiary-picker-search">
              <input type="search" placeholder="Search" />
              <span>⌕</span>
            </label>
            <div className="beneficiary-picker-list">
              {[
                ['Musa Ibrahim Imam', 'MI'],
                ['Aisha Shehu Muhammad', 'AS'],
                ['Ibrahim Adam Isah', 'IA'],
              ].map(([name, initials]) => (
                <button
                  type="button"
                  className="beneficiary-picker-row"
                  key={name}
                  onClick={() => { setSelectedBeneficiary(name); setShowBeneficiaryPicker(false) }}
                >
                  <span className="beneficiary-picker-avatar">{initials}</span>
                  <strong>{name}</strong>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === 'home' && showTransferDetails && (
        <div className="transfer-details-backdrop" role="presentation">
          <form className="transfer-details-modal" onSubmit={(event) => { event.preventDefault(); setShowTransferDetails(false); setActiveView('transfer-review') }}>
            <label htmlFor="transferReason">Reason for transfer</label>
            <select id="transferReason" defaultValue="">
              <option value="" disabled>-Select-</option>
              <option>Family support</option>
              <option>Education</option>
              <option>Medical expenses</option>
              <option>Business payment</option>
            </select>

            <label htmlFor="fundSource">Select source of funds</label>
            <select id="fundSource" defaultValue="">
              <option value="" disabled>-Select-</option>
              <option>Salary</option>
              <option>Savings</option>
              <option>Business income</option>
            </select>

            <label className="transfer-terms">
              <input type="checkbox" />
              <span>I agree to the <b>terms &amp; conditions</b> and <b>privacy policy</b></span>
            </label>

            <button type="submit" className="send-now-button">Send now</button>
          </form>
        </div>
      )}

      {activeView === 'home' && showSendConfirmation && (
        <div className="send-confirmation-backdrop" role="presentation">
          <div className="send-confirmation-modal">
            <div className="send-confirmation-actions">
              <button type="button" className="send-confirmation-no" onClick={() => { setShowSendConfirmation(false); setActiveView('home') }}>No</button>
              <button type="button" className="send-confirmation-yes" onClick={() => { setShowSendConfirmation(false); setShowTransferDetails(true) }}>Yes</button>
            </div>
          </div>
        </div>
      )}
    </section>
  </main>
  )
}

export default DashboardPage
