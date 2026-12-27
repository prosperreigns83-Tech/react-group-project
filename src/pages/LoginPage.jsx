import { useState } from 'react'

const LoginPage = ({ onRegister, onSignIn }) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <main className="login-page">
      <h1>Welcome back!</h1>
      <p className="login-subtitle">
        New to CosmoRemit? <button type="button" onClick={onRegister}>Sign up</button>
      </p>

      <form className="login-form" onSubmit={(event) => { event.preventDefault(); onSignIn() }}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          className="login-input"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label htmlFor="password">Password</label>
        <div className="password-input">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
          />
          <button
            type="button"
            className="password-toggle"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword(!showPassword)}
          >
            <span className="eye-icon" />
          </button>
        </div>

        <button type="submit" className="signin-button">Sign in</button>
        <button type="button" className="forgot-button">Forgot password?</button>
      </form>
    </main>
  )
}

export default LoginPage
