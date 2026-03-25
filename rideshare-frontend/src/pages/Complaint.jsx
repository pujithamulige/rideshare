import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveComplaint } from '../services/ComplaintService'

export default function Complaint() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ customer: { customerId: '' }, message: '' })
  const [status, setStatus] = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(false)

  const customerId = localStorage.getItem('customerId')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await saveComplaint({
        ...form,
        customer: { customerId: form.customer.customerId || customerId }
      })
      setStatus({ text: 'Complaint submitted successfully!', type: 'success' })
      setForm({ customer: { customerId: '' }, message: '' })
    } catch {
      setStatus({ text: 'Failed to submit complaint!', type: 'error' })
    }
    setLoading(false)
    setTimeout(() => setStatus({ text: '', type: '' }), 3000)
  }

  return (
    <div style={s.page}>

      {/* NAVBAR */}
      <nav style={s.nav}>
        <div style={s.navBrand} onClick={() => navigate('/dashboard')}>
          <div style={s.logo}>R</div>
          <span style={s.brand}>RideShare</span>
        </div>
        <button style={s.btnGhost} onClick={() => navigate('/dashboard')}>
          ← Dashboard
        </button>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div>
          <div style={s.heroChip}>📝 Complaint Center</div>
          <h1 style={s.heroHeading}>
            Submit a <span style={s.accent}>Complaint</span>
          </h1>
          <p style={s.heroSub}>
            Tell us your issue and we’ll resolve it quickly.
          </p>
        </div>
      </section>

      {/* MAIN */}
      <section style={s.main}>

        {/* MESSAGE */}
        {status.text && (
          <div style={{
            ...s.toast,
            background: status.type === 'success' ? '#F0FDFB' : '#FEF2F2',
            color: status.type === 'success' ? '#059669' : '#DC2626'
          }}>
            {status.text}
          </div>
        )}

        <div style={s.grid}>

          {/* FORM */}
          <div style={s.card}>
            <h3 style={s.cardTitle}>📋 Complaint Form</h3>

            <form onSubmit={handleSubmit}>
              <div style={s.field}>
                <label style={s.label}>Customer ID</label>
                <input
                  style={s.input}
                  value={form.customer.customerId || customerId || ''}
                  onChange={(e) =>
                    setForm({ ...form, customer: { customerId: e.target.value } })
                  }
                  required
                />
              </div>

              <div style={s.field}>
                <label style={s.label}>Category</label>
                <select style={s.input}>
                  <option>Driver Issue</option>
                  <option>Route Problem</option>
                  <option>Booking Issue</option>
                  <option>Vehicle Issue</option>
                  <option>Other</option>
                </select>
              </div>

              <div style={s.field}>
                <label style={s.label}>Message</label>
                <textarea
                  style={{ ...s.input, height: '120px' }}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                />
              </div>

              <button style={s.btnPrimary}>
                {loading ? 'Submitting...' : 'Submit Complaint'}
              </button>
            </form>
          </div>

          {/* SIDE INFO */}
          <div style={s.sidebar}>
            <div style={s.infoCard}>
              <h4>⚡ Response Time</h4>
              <p>Critical: 2 hrs</p>
              <p>General: 24 hrs</p>
              <p>Suggestions: 48 hrs</p>
            </div>

            <div style={s.infoCardLight}>
              <h4>💡 Tips</h4>
              <p>✔ Add booking ID</p>
              <p>✔ Describe clearly</p>
              <p>✔ Include time/date</p>
            </div>
          </div>

        </div>
      </section>
    </div>
  )
}

/* STYLES */
const s = {
  page: { minHeight: '100vh', background: '#F8FAFC', fontFamily: 'sans-serif' },

  nav: {
    display: 'flex', justifyContent: 'space-between',
    padding: '16px 40px', background: '#0F172A', color: '#fff'
  },
  navBrand: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  logo: { width: 32, height: 32, borderRadius: 8, background: '#1A9E8F', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' },
  brand: { fontWeight: '800' },

  btnGhost: { background: 'transparent', border: '1px solid #334155', color: '#94A3B8', padding: '6px 12px', borderRadius: '8px', cursor: 'pointer' },

  hero: { padding: '40px', background: '#0F172A', color: '#fff' },
  heroChip: { background: '#1A9E8F20', padding: '6px 14px', borderRadius: '20px', display: 'inline-block', marginBottom: '10px' },
  heroHeading: { fontSize: '36px', fontWeight: '900' },
  accent: { color: '#1A9E8F' },
  heroSub: { color: '#94A3B8' },

  main: { padding: '30px 40px' },
  toast: { padding: '10px', borderRadius: '8px', marginBottom: '20px' },

  grid: { display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' },

  card: { background: '#fff', padding: '24px', borderRadius: '16px', border: '1px solid #E5E7EB' },
  cardTitle: { marginBottom: '20px' },

  field: { marginBottom: '16px' },
  label: { fontSize: '13px', fontWeight: '600' },
  input: { width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #E5E7EB' },

  btnPrimary: { width: '100%', padding: '12px', background: '#1A9E8F', color: '#fff', border: 'none', borderRadius: '10px', cursor: 'pointer' },

  sidebar: { display: 'flex', flexDirection: 'column', gap: '16px' },

  infoCard: { background: '#1A9E8F', color: '#fff', padding: '20px', borderRadius: '16px' },
  infoCardLight: { background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #E5E7EB' }
}