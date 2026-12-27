import { useState } from 'react'
import VerifyEmailPage from './VerifyEmailPage.jsx'
import UploadCredentialsPage from './UploadCredentialsPage.jsx'
import PassportPhotoPage from './PassportPhotoPage.jsx'
import ProofOfResidencePage from './ProofOfResidencePage.jsx'
import TransactionPinPage from './TransactionPinPage.jsx'
import ConfirmPinPage from './ConfirmPinPage.jsx'

const RegisterPage = ({ onBack, onComplete }) => {
  const [showPassword, setShowPassword] = useState(false)
  const [registerStep, setRegisterStep] = useState('signup')

  if (registerStep === 'verify') {
    return <VerifyEmailPage onBack={onBack} onNext={() => setRegisterStep('upload')} />
  }

  if (registerStep === 'upload') {
    return <UploadCredentialsPage onBack={onBack} onNext={() => setRegisterStep('photograph')} />
  }

  if (registerStep === 'photograph') {
    return <PassportPhotoPage onBack={onBack} onNext={() => setRegisterStep('residence')} />
  }

  if (registerStep === 'residence') {
    return <ProofOfResidencePage onBack={onBack} onNext={() => setRegisterStep('pin')} />
  }

  if (registerStep === 'pin') {
    return <TransactionPinPage onBack={onBack} onSubmit={() => setRegisterStep('confirm-pin')} />
  }

  if (registerStep === 'confirm-pin') {
    return <ConfirmPinPage onBack={onBack} onSubmit={onComplete} />
  }

  return (
    <main className="register-page">
      <aside className="register-aside">
        <div className="register-tagline">
          <p>The fastest way to</p>
          <strong>send money abroad</strong>
        </div>
        <div className="register-logo">Logo</div>
      </aside>

      <section className="register-content">
        <button className="register-back" type="button" onClick={onBack}>Logo</button>
        <div className="register-stepper">
          <div className="register-step active"><b>1</b><span>Sign up</span></div>
          <i />
          <div className="register-step"><b>2</b><span>Verify Email</span></div>
          <i />
          <div className="register-step"><b>3</b><span>Upload credentials</span></div>
        </div>

        <form className="register-form" onSubmit={(event) => { event.preventDefault(); setRegisterStep('verify') }}>
          <h1>Sign up</h1>
          <p>Please fill in your name as it appears on your official documents and government IDs.</p>

          <div className="register-grid">
            <div className="register-field">
              <label htmlFor="firstName">First name</label>
              <input id="firstName" />
            </div>
            <div className="register-field">
              <label htmlFor="lastName">Last name</label>
              <input id="lastName" />
            </div>
            <div className="register-field">
              <label htmlFor="country">Country of residence</label>
              <input id="country" />
            </div>
            <div className="register-field">
              <label htmlFor="registerEmail">Email</label>
              <input id="registerEmail" type="email" />
            </div>
            <div className="register-field">
              <label htmlFor="phone">Phone number</label>
              <input id="phone" type="tel" />
            </div>
            <div className="register-field">
              <label htmlFor="registerPassword">Password</label>
              <div className="register-password">
                <input id="registerPassword" type={showPassword ? 'text' : 'password'} />
                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="small-eye" />
                </button>
              </div>
            </div>
            <div className="register-field">
              <label htmlFor="confirmPassword">Confirm password</label>
              <div className="register-password">
                <input id="confirmPassword" type="password" />
                <span className="confirm-eye"><span className="small-eye" /></span>
              </div>
            </div>
          </div>

          <div className="register-actions">
            <label className="terms"><input type="checkbox" /> I agree to the <a href="#terms">terms &amp; conditions</a> and <a href="#privacy">privacy policy.</a></label>
            <button type="submit" className="next-button">Next</button>
          </div>
        </form>
      </section>
    </main>
  )
}

export default RegisterPage
