import React, { useEffect, useState } from 'react'
import { getAllRoutes } from '../services/RouteService'
import { getAllEmployees } from '../services/EmployeeService'
import { saveBooking } from '../services/BookingService'
import { useNavigate } from 'react-router-dom'

export default function Booking() {
  const navigate = useNavigate()
  const [routes, setRoutes] = useState([])
  const [employees, setEmployees] = useState([])
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({
    customer: { customerId: '' },
    route: { routeId: '' },
    employee: { username: '' },
    bookingDate: '',
    bookingTime: '',
    seatCount: 1,
  })

  useEffect(() => {
    getAllRoutes().then(res => setRoutes(res.data))
    getAllEmployees().then(res => setEmployees(res.data))
  }, [])

  const selectedRoute = routes.find(r => String(r.routeId) === String(form.route.routeId))
  const selectedDriver = employees.find(e => e.username === form.employee.username)

  const handleSubmit = async () => {
    setLoading(true)
    try {
      await saveBooking(form)
      setSuccess(true)
      setMessage('Booking confirmed successfully!')
    } catch {
      setMessage('Booking failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const steps = ['Ride Details', 'Schedule', 'Confirm']

  const perks = [
    { icon: '🛡️', label: 'Safe & Verified', sub: 'All drivers background verified' },
    { icon: '💳', label: 'Easy Payment', sub: 'Pay later or cashless' },
    { icon: '📍', label: 'Live Tracking', sub: 'Track your ride in real-time' },
    { icon: '⭐', label: 'Rated Drivers', sub: 'Top-rated experienced drivers' },
  ]

  if (success) return (
    <div style={s.page}>
      <nav style={s.nav}>
        <div style={s.navBrand} onClick={() => navigate('/')} ><div style={s.navLogoMark}>R</div><span style={s.navBrandName}>RideShare</span></div>
      </nav>
      <div style={s.successWrap}>
        <div style={s.successCard}>
          <div style={s.successIcon}>✅</div>
          <h2 style={s.successTitle}>Booking Confirmed!</h2>
          <p style={s.successMsg}>Your ride has been successfully booked. The driver will be notified and you'll receive confirmation shortly.</p>
          {selectedRoute && <div style={s.successRoute}>{selectedRoute.startPoint} → {selectedRoute.endPoint}</div>}
          <div style={s.successMeta}>
            {form.bookingDate && <span>📅 {form.bookingDate}</span>}
            {form.bookingTime && <span>⏰ {form.bookingTime}</span>}
            <span>💺 {form.seatCount} seat{form.seatCount > 1 ? 's' : ''}</span>
          </div>
          <button style={s.btnPrimary} onClick={() => navigate('/my-bookings')}>View My Bookings →</button>
          <button style={{ ...s.btnOutline, marginTop: '10px' }} onClick={() => { setSuccess(false); setStep(1); setForm({ customer: { customerId: '' }, route: { routeId: '' }, employee: { username: '' }, bookingDate: '', bookingTime: '', seatCount: 1 }) }}>Book Another Ride</button>
        </div>
      </div>
    </div>
  )

  return (
    <div style={s.page}>
      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.navBrand} onClick={() => navigate('/')} style={{ cursor: 'pointer', ...s.navBrand }}>
          <div style={s.navLogoMark}>R</div>
          <span style={s.navBrandName}>RideShare</span>
        </div>
        <button style={s.btnGhost} onClick={() => navigate('/')}>← Back to Dashboard</button>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBlob} />
        <div style={s.heroInner}>
          <div style={s.heroContent}>
            <div style={s.heroChip}>🚗 Book a Ride</div>
            <h1 style={s.heroHeading}>Your ride, your<br /><span style={s.heroAccent}>way.</span></h1>
            <p style={s.heroSub}>Pick your route, choose your driver, and schedule your ride — done in under 2 minutes.</p>
          </div>
          <div style={s.perksRow}>
            {perks.map((p, i) => (
              <div key={i} style={s.perkCard}>
                <span style={s.perkIcon}>{p.icon}</span>
                <div style={s.perkLabel}>{p.label}</div>
                <div style={s.perkSub}>{p.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section style={s.formSection}>
        <div style={s.formInner}>
          {/* Steps */}
          <div style={s.stepsBar}>
            {steps.map((st, i) => (
              <div key={i} style={s.stepItem}>
                <div style={{ ...s.stepNum, background: step > i + 1 ? '#1A9E8F' : step === i + 1 ? '#0F172A' : '#E5E7EB', color: step >= i + 1 ? '#fff' : '#94A3B8' }}>
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span style={{ ...s.stepLabel, color: step >= i + 1 ? '#0F172A' : '#94A3B8', fontWeight: step === i + 1 ? '700' : '500' }}>{st}</span>
                {i < steps.length - 1 && <div style={{ ...s.stepLine, background: step > i + 1 ? '#1A9E8F' : '#E5E7EB' }} />}
              </div>
            ))}
          </div>

          <div style={s.formGrid}>
            {/* Form Card */}
            <div style={s.formCard}>
              {step === 1 && (
                <>
                  <h3 style={s.formTitle}>Ride Details</h3>
                  <div style={s.formGroup}>
                    <label style={s.label}>Your Customer ID</label>
                    <input style={s.input} type="text" placeholder="Enter your customer ID"
                      onChange={e => setForm({ ...form, customer: { customerId: e.target.value } })} required />
                  </div>
                  <div style={s.formGroup}>
                    <label style={s.label}>Select Route</label>
                    <select style={s.input} onChange={e => setForm({ ...form, route: { routeId: e.target.value } })}>
                      <option value="">— Choose a route —</option>
                      {routes.map(r => (
                        <option key={r.routeId} value={r.routeId}>{r.startPoint} → {r.endPoint} ({r.distance} km)</option>
                      ))}
                    </select>
                  </div>
                  <div style={s.formGroup}>
                    <label style={s.label}>Select Driver</label>
                    <select style={s.input} onChange={e => setForm({ ...form, employee: { username: e.target.value } })}>
                      <option value="">— Choose a driver —</option>
                      {employees.map(emp => (
                        <option key={emp.username} value={emp.username}>{emp.username} — {emp.vehicleModel} ({emp.vehicleNumber})</option>
                      ))}
                    </select>
                  </div>
                  <button style={s.btnPrimary} onClick={() => setStep(2)} disabled={!form.customer.customerId || !form.route.routeId || !form.employee.username}>Continue →</button>
                </>
              )}

              {step === 2 && (
                <>
                  <h3 style={s.formTitle}>Schedule Your Ride</h3>
                  <div style={s.formRow}>
                    <div style={s.formGroup}>
                      <label style={s.label}>Booking Date</label>
                      <input style={s.input} type="date" name="bookingDate" onChange={e => setForm({ ...form, bookingDate: e.target.value })} required />
                    </div>
                    <div style={s.formGroup}>
                      <label style={s.label}>Pickup Time</label>
                      <input style={s.input} type="time" name="bookingTime" onChange={e => setForm({ ...form, bookingTime: e.target.value })} required />
                    </div>
                  </div>
                  <div style={s.formGroup}>
                    <label style={s.label}>Number of Seats (max 4)</label>
                    <div style={s.seatSelector}>
                      {[1, 2, 3, 4].map(n => (
                        <button key={n} style={{ ...s.seatBtn, ...(form.seatCount === n ? s.seatBtnActive : {}) }}
                          onClick={() => setForm({ ...form, seatCount: n })}>{n}</button>
                      ))}
                    </div>
                  </div>
                  <div style={s.stepActions}>
                    <button style={s.btnOutline} onClick={() => setStep(1)}>← Back</button>
                    <button style={s.btnPrimary} onClick={() => setStep(3)} disabled={!form.bookingDate || !form.bookingTime}>Review Booking →</button>
                  </div>
                </>
              )}

              {step === 3 && (
                <>
                  <h3 style={s.formTitle}>Confirm Your Booking</h3>
                  <div style={s.reviewCard}>
                    <div style={s.reviewRow}><span style={s.reviewKey}>Route</span><span style={s.reviewVal}>{selectedRoute ? `${selectedRoute.startPoint} → ${selectedRoute.endPoint}` : '—'}</span></div>
                    <div style={s.reviewRow}><span style={s.reviewKey}>Distance</span><span style={s.reviewVal}>{selectedRoute ? `${selectedRoute.distance} km` : '—'}</span></div>
                    <div style={s.reviewRow}><span style={s.reviewKey}>Driver</span><span style={s.reviewVal}>{selectedDriver ? selectedDriver.username : '—'}</span></div>
                    <div style={s.reviewRow}><span style={s.reviewKey}>Vehicle</span><span style={s.reviewVal}>{selectedDriver ? `${selectedDriver.vehicleModel} (${selectedDriver.vehicleNumber})` : '—'}</span></div>
                    <div style={s.reviewRow}><span style={s.reviewKey}>Date</span><span style={s.reviewVal}>{form.bookingDate || '—'}</span></div>
                    <div style={s.reviewRow}><span style={s.reviewKey}>Time</span><span style={s.reviewVal}>{form.bookingTime || '—'}</span></div>
                    <div style={{ ...s.reviewRow, borderBottom: 'none' }}><span style={s.reviewKey}>Seats</span><span style={s.reviewVal}>{form.seatCount}</span></div>
                  </div>
                  {message && <div style={{ ...s.alert, background: success ? '#F0FDFB' : '#FEF2F2', color: success ? '#1A9E8F' : '#DC2626', border: `1px solid ${success ? '#1A9E8F' : '#DC2626'}40` }}>{message}</div>}
                  <div style={s.stepActions}>
                    <button style={s.btnOutline} onClick={() => setStep(2)}>← Back</button>
                    <button style={{ ...s.btnPrimary, opacity: loading ? 0.7 : 1 }} onClick={handleSubmit} disabled={loading}>
                      {loading ? 'Confirming...' : '✅ Confirm Booking'}
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Sidebar Summary */}
            <div style={s.sidebar}>
              <div style={s.summaryCard}>
                <h4 style={s.summaryTitle}>Booking Summary</h4>
                <div style={s.summaryRoute}>
                  <div style={s.summaryPoint}><span style={s.dotGreen} /><span>{selectedRoute?.startPoint || 'Select route'}</span></div>
                  <div style={s.summaryLine} />
                  <div style={s.summaryPoint}><span style={s.dotBlue} /><span>{selectedRoute?.endPoint || '—'}</span></div>
                </div>
                {selectedRoute && <div style={s.summaryMeta}><span>📏 {selectedRoute.distance} km</span><span>💰 Est. ₹{(selectedRoute.distance * 4.5).toFixed(0)}</span></div>}
                {selectedDriver && (
                  <div style={s.driverPreview}>
                    <div style={s.driverAvatar}>{selectedDriver.username[0].toUpperCase()}</div>
                    <div>
                      <div style={s.driverName}>{selectedDriver.username}</div>
                      <div style={s.driverVehicle}>{selectedDriver.vehicleModel}</div>
                    </div>
                    <span style={s.driverRating}>⭐ 4.8</span>
                  </div>
                )}
                {form.bookingDate && <div style={s.summaryDate}>📅 {form.bookingDate} {form.bookingTime && `at ${form.bookingTime}`}</div>}
                <div style={s.summarySeats}>💺 {form.seatCount} seat{form.seatCount > 1 ? 's' : ''} reserved</div>
              </div>

              <div style={s.tipsCard}>
                <h4 style={s.tipsTitle}>💡 Booking Tips</h4>
                <ul style={s.tipsList}>
                  <li style={s.tipsItem}>Book at least 30 minutes in advance</li>
                  <li style={s.tipsItem}>Be at the pickup point 5 minutes early</li>
                  <li style={s.tipsItem}>Max 4 seats per booking</li>
                  <li style={s.tipsItem}>Cancel free up to 15 minutes before</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const s = {
  page: { minHeight: '100vh', background: '#F8FAFC', fontFamily: "'Plus Jakarta Sans','Segoe UI',sans-serif", color: '#0F172A' },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: '68px', background: '#fff', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' },
  navBrand: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  navLogoMark: { width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '16px' },
  navBrandName: { fontSize: '18px', fontWeight: '800', color: '#0F172A' },
  btnGhost: { padding: '7px 14px', borderRadius: '8px', border: '1px solid #E5E7EB', background: 'transparent', color: '#374151', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  hero: { position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#F0FDFB,#EFF6FF)', borderBottom: '1px solid #E5E7EB', padding: '50px 40px' },
  heroBlob: { position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle,#1A9E8F18 0%,transparent 70%)', top: '-100px', right: '-50px', pointerEvents: 'none' },
  heroInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '40px', flexWrap: 'wrap' },
  heroContent: {},
  heroChip: { display: 'inline-flex', gap: '8px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: '100px', padding: '6px 16px', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '16px' },
  heroHeading: { fontSize: '42px', fontWeight: '900', lineHeight: 1.1, color: '#0F172A', marginBottom: '12px', letterSpacing: '-0.8px' },
  heroAccent: { color: '#1A9E8F' },
  heroSub: { fontSize: '16px', color: '#64748B', lineHeight: 1.6, maxWidth: '400px' },
  perksRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  perkCard: { background: '#fff', border: '1px solid #E5E7EB', borderRadius: '14px', padding: '16px', minWidth: '140px', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  perkIcon: { fontSize: '22px', display: 'block', marginBottom: '8px' },
  perkLabel: { fontSize: '13px', fontWeight: '700', color: '#0F172A', marginBottom: '4px' },
  perkSub: { fontSize: '11px', color: '#94A3B8' },
  formSection: { padding: '40px 40px 60px' },
  formInner: { maxWidth: '1200px', margin: '0 auto' },
  stepsBar: { display: 'flex', alignItems: 'center', marginBottom: '32px' },
  stepItem: { display: 'flex', alignItems: 'center', gap: '10px' },
  stepNum: { width: '32px', height: '32px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '800', flexShrink: 0, transition: 'all 0.3s' },
  stepLabel: { fontSize: '14px', whiteSpace: 'nowrap', marginRight: '16px' },
  stepLine: { height: '2px', width: '60px', borderRadius: '2px', marginRight: '10px' },
  formGrid: { display: 'grid', gridTemplateColumns: '1fr 320px', gap: '24px', alignItems: 'start' },
  formCard: { background: '#fff', borderRadius: '20px', padding: '32px', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  formTitle: { fontSize: '20px', fontWeight: '800', color: '#0F172A', marginBottom: '24px' },
  formGroup: { marginBottom: '20px' },
  formRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  label: { display: 'block', fontSize: '13px', fontWeight: '700', color: '#374151', marginBottom: '8px' },
  input: { width: '100%', padding: '12px 14px', borderRadius: '10px', border: '1.5px solid #E5E7EB', fontSize: '14px', color: '#0F172A', background: '#F8FAFC', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' },
  seatSelector: { display: 'flex', gap: '10px' },
  seatBtn: { width: '52px', height: '52px', borderRadius: '12px', border: '2px solid #E5E7EB', background: '#F8FAFC', fontSize: '18px', fontWeight: '800', cursor: 'pointer', color: '#374151', transition: 'all 0.2s' },
  seatBtnActive: { background: '#0F172A', color: '#fff', borderColor: '#0F172A' },
  stepActions: { display: 'flex', gap: '12px', marginTop: '24px' },
  btnPrimary: { flex: 1, padding: '14px 24px', borderRadius: '12px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', color: '#fff', border: 'none', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
  btnOutline: { flex: 1, padding: '14px 24px', borderRadius: '12px', border: '2px solid #E5E7EB', background: 'transparent', color: '#374151', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
  alert: { padding: '12px 16px', borderRadius: '10px', marginBottom: '16px', fontSize: '14px', fontWeight: '600' },
  reviewCard: { background: '#F8FAFC', borderRadius: '14px', padding: '20px', marginBottom: '20px' },
  reviewRow: { display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #E5E7EB' },
  reviewKey: { fontSize: '13px', color: '#94A3B8', fontWeight: '600' },
  reviewVal: { fontSize: '13px', color: '#0F172A', fontWeight: '700', textAlign: 'right' },
  sidebar: { display: 'flex', flexDirection: 'column', gap: '16px' },
  summaryCard: { background: '#fff', borderRadius: '18px', padding: '24px', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  summaryTitle: { fontSize: '15px', fontWeight: '800', color: '#0F172A', marginBottom: '20px' },
  summaryRoute: { marginBottom: '16px' },
  summaryPoint: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#1E293B', marginBottom: '6px' },
  summaryLine: { width: '2px', height: '18px', background: '#E5E7EB', marginLeft: '7px', marginBottom: '6px' },
  dotGreen: { width: '14px', height: '14px', borderRadius: '50%', background: '#1A9E8F', display: 'inline-block', flexShrink: 0 },
  dotBlue: { width: '14px', height: '14px', borderRadius: '50%', background: '#2563EB', display: 'inline-block', flexShrink: 0 },
  summaryMeta: { display: 'flex', gap: '16px', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '16px', paddingBottom: '16px', borderBottom: '1px solid #F3F4F6' },
  driverPreview: { display: 'flex', alignItems: 'center', gap: '12px', background: '#F8FAFC', borderRadius: '12px', padding: '12px', marginBottom: '16px' },
  driverAvatar: { width: '38px', height: '38px', borderRadius: '50%', background: 'linear-gradient(135deg,#1A9E8F,#2563EB)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '800', fontSize: '16px' },
  driverName: { fontSize: '13px', fontWeight: '700', color: '#0F172A' },
  driverVehicle: { fontSize: '11px', color: '#94A3B8' },
  driverRating: { marginLeft: 'auto', fontSize: '12px', fontWeight: '700', color: '#F59E0B' },
  summaryDate: { fontSize: '13px', color: '#374151', fontWeight: '600', marginBottom: '8px' },
  summarySeats: { fontSize: '13px', color: '#374151', fontWeight: '600' },
  tipsCard: { background: '#F0FDFB', borderRadius: '16px', padding: '20px', border: '1px solid #1A9E8F20' },
  tipsTitle: { fontSize: '14px', fontWeight: '800', color: '#0F172A', marginBottom: '12px' },
  tipsList: { margin: 0, paddingLeft: '16px' },
  tipsItem: { fontSize: '12px', color: '#374151', marginBottom: '8px', lineHeight: 1.5 },
  successWrap: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 'calc(100vh - 68px)', padding: '40px' },
  successCard: { background: '#fff', borderRadius: '24px', padding: '48px', maxWidth: '480px', width: '100%', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.1)', border: '1px solid #E5E7EB' },
  successIcon: { fontSize: '56px', marginBottom: '16px' },
  successTitle: { fontSize: '28px', fontWeight: '900', color: '#0F172A', marginBottom: '12px' },
  successMsg: { fontSize: '15px', color: '#64748B', lineHeight: 1.6, marginBottom: '24px' },
  successRoute: { background: '#F0FDFB', color: '#1A9E8F', fontWeight: '700', fontSize: '16px', padding: '12px 20px', borderRadius: '12px', marginBottom: '16px' },
  successMeta: { display: 'flex', gap: '16px', justifyContent: 'center', fontSize: '13px', color: '#64748B', fontWeight: '600', marginBottom: '28px' },
}