import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { signupUser } from '../services/AuthService'
import './Auth.css'

function Signup() {
  const [form, setForm] = useState({
    customerId: '',
    customerName: '',
    emailId: '',
    mobileNumber: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [strength, setStrength] = useState(0)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    if (e.target.name === 'password') checkStrength(e.target.value)
  }

  const checkStrength = (val) => {
    let score = 0
    if (val.length >= 6) score++
    if (val.length >= 10) score++
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++
    if (/[^A-Za-z0-9]/.test(val)) score++
    setStrength(score)
  }

  const getBarColor = (index) => {
    const colors = ['#E24B4A', '#EF9F27', '#D47832', '#6b9e1d']
    if (index < strength) return colors[strength - 1]
    return '#e8e0d4'
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await signupUser(form)
      if (res.data) {
        navigate('/login')
      } else {
        setError('Signup failed! Try again.')
      }
    } catch (err) {
      setError('Signup failed! Please try again.')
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
            <button className="rs-tab"
              onClick={() => navigate('/login')}>
              Sign In
            </button>
            <button className="rs-tab active">Create Account</button>
          </div>

          <h2 className="rs-heading">Join RideShare</h2>
          <p className="rs-sub">Create your corporate account today</p>

          {error && <div className="rs-error">{error}</div>}

          <form onSubmit={handleSignup}>
            <div className="rs-row">
              <div className="rs-field">
                <label className="rs-label">Customer ID</label>
                <input
                  className="rs-input"
                  type="text"
                  name="customerId"
                  placeholder="C001"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="rs-field">
                <label className="rs-label">Full Name</label>
                <input
                  className="rs-input"
                  type="text"
                  name="customerName"
                  placeholder="John Doe"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="rs-field">
              <label className="rs-label">Work Email</label>
              <input
                className="rs-input"
                type="email"
                name="emailId"
                placeholder="you@company.com"
                onChange={handleChange}
                required
              />
            </div>

            <div className="rs-field">
              <label className="rs-label">Mobile Number</label>
              <input
                className="rs-input"
                type="number"
                name="mobileNumber"
                placeholder="+91 98765 43210"
                onChange={handleChange}
                required
              />
            </div>

            <div className="rs-field">
              <label className="rs-label">Password</label>
              <input
                className="rs-input"
                type="password"
                name="password"
                placeholder="Create a strong password"
                onChange={handleChange}
                required
              />
              <div className="rs-strength">
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="rs-strength-bar"
                    style={{ background: getBarColor(i) }}
                  />
                ))}
              </div>
            </div>

            <button className="rs-btn" type="submit" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account →'}
            </button>
          </form>

          <div className="rs-footer" style={{ marginTop: '1rem' }}>
            Already have an account?{' '}
            <a href="#" onClick={() => navigate('/login')}>Sign in</a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup