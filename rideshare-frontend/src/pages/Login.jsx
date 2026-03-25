import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/AuthService'
import './Auth.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await loginUser({ emailId: email, password: password })
      if (res.data && res.data.success === true) {
        localStorage.setItem('user', email)
        localStorage.setItem('token', res.data.token)
        localStorage.setItem('customerId', res.data.customer.customerId)
        navigate('/dashboard')
      } else {
        setError('Invalid email or password!')
      }
    } catch (err) {
      setError('Invalid email or password!')
    }
    setLoading(false)
  }

  return (
    <div className="rs-wrap">
      <div className="rs-left">
        <div className="rs-logo">
          <div className="rs-logo-icon">🚗</div>
          <div className="rs-logo-text">Ride<span>Share</span></div>
        </div>
        <div className="rs-left-body">
          <div className="rs-left-tag">
            <span className="rs-dot"></span> Corporate Carpooling
          </div>
          <h2 className="rs-left-title">
            Smart rides,<br />shared <span>together.</span>
          </h2>
          <p className="rs-left-desc">
            A smarter way to commute. Connect with verified colleagues,
            reduce costs, and make every ride count.
          </p>
          <div className="rs-stats">
            <div>
              <div className="rs-stat-num">4k+</div>
              <div className="rs-stat-lbl">Active Riders</div>
            </div>
            <div>
              <div className="rs-stat-num">98%</div>
              <div className="rs-stat-lbl">On-time Rate</div>
            </div>
            <div>
              <div className="rs-stat-num">50+</div>
              <div className="rs-stat-lbl">Routes</div>
            </div>
          </div>
        </div>
        <div className="rs-left-footer">
          © 2026 RideShare Inc. All rights reserved.
        </div>
      </div>

      <div className="rs-right">
        <div className="rs-form-wrap">
          <div className="rs-tabs">
            <button className="rs-tab active">Sign In</button>
            <button className="rs-tab" onClick={() => navigate('/signup')}>
              Create Account
            </button>
          </div>
          <h2 className="rs-heading">Welcome back</h2>
          <p className="rs-sub">Sign in to your carpool account</p>

          {error && <div className="rs-error">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="rs-field">
              <label className="rs-label">Email address</label>
              <input
                className="rs-input"
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="rs-field">
              <label className="rs-label">Password</label>
              <input
                className="rs-input"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="rs-forgot">
              <a href="#">Forgot password?</a>
            </div>
            <button className="rs-btn" type="submit" disabled={loading}>
              {loading ? 'Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div className="rs-divider">
            <div className="rs-divider-line"></div>
            <span className="rs-divider-text">or</span>
            <div className="rs-divider-line"></div>
          </div>

          <button className="rs-google-btn">
            <svg width="16" height="16" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          <div className="rs-footer">
            No account?{' '}
            <a href="#" onClick={() => navigate('/signup')}>Sign up free</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login