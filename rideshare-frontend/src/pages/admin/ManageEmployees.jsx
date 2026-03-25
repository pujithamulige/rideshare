import React, { useEffect, useState } from 'react'
import { getAllEmployees, saveEmployee, editEmployee, deleteEmployee } from '../../services/EmployeeService'
import { useNavigate } from 'react-router-dom'

export default function ManageEmployees() {
  const navigate = useNavigate()
  const [employees, setEmployees] = useState([])
  const [form, setForm] = useState({ username: '', password: '', email: '', mobileNumber: '', vehicleModel: '', vehicleNumber: '', verified: false, active: true })
  const [isEditing, setIsEditing] = useState(false)
  const [message, setMessage] = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => { fetchEmployees() }, [])

  const fetchEmployees = () => {
    setLoading(true)
    getAllEmployees().then(res => { setEmployees(res.data); setLoading(false) }).catch(() => setLoading(false))
  }

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      if (isEditing) { await editEmployee(form.username, form); setMessage({ text: 'Driver updated successfully!', type: 'success' }) }
      else { await saveEmployee(form); setMessage({ text: 'New driver added!', type: 'success' }) }
      resetForm()
      fetchEmployees()
    } catch { setMessage({ text: 'Operation failed. Please try again.', type: 'error' }) }
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const resetForm = () => {
    setForm({ username: '', password: '', email: '', mobileNumber: '', vehicleModel: '', vehicleNumber: '', verified: false, active: true })
    setIsEditing(false)
    setShowForm(false)
  }

  const handleEdit = emp => { setForm(emp); setIsEditing(true); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  const handleDelete = async id => {
    if (!window.confirm('Delete this driver?')) return
    await deleteEmployee(id)
    setMessage({ text: 'Driver deleted.', type: 'success' })
    fetchEmployees()
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const filtered = employees.filter(e =>
    search === '' || e.username?.toLowerCase().includes(search.toLowerCase()) ||
    e.email?.toLowerCase().includes(search.toLowerCase()) || e.vehicleModel?.toLowerCase().includes(search.toLowerCase())
  )

  const stats = [
    { label: 'Total Drivers', val: employees.length, icon: '👨‍💼', color: '#2563EB' },
    { label: 'Verified', val: employees.filter(e => e.verified).length, icon: '✅', color: '#1A9E8F' },
    { label: 'Active', val: employees.filter(e => e.active).length, icon: '🟢', color: '#7C3AED' },
    { label: 'Pending Verify', val: employees.filter(e => !e.verified).length, icon: '⏳', color: '#F59E0B' },
  ]

  return (
    <div style={s.page}>
      <nav style={s.nav}>
        <div style={s.navBrand} onClick={() => navigate('/admin/dashboard')}>
          <div style={s.navLogoMark}>R</div>
          <span style={s.navBrandName}>RideShare</span>
          <span style={s.adminBadge}>Admin</span>
        </div>
        <div style={s.navRight}>
          <button style={s.btnGhost} onClick={() => navigate('/admin/dashboard')}>← Dashboard</button>
          <button style={s.btnPrimary} onClick={() => { setShowForm(true); setIsEditing(false) }}>+ Add Driver</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBlob} />
        <div style={s.heroInner}>
          <div>
            <div style={s.heroChip}>👨‍💼 Driver Management</div>
            <h1 style={s.heroHeading}>Manage <span style={s.heroAccent}>Drivers</span></h1>
            <p style={s.heroSub}>Add, verify, and manage all drivers on the RideShare platform.</p>
          </div>
          <div style={s.heroStatsRow}>
            {stats.map((st, i) => (
              <div key={i} style={s.heroStat}>
                <div style={{ ...s.heroStatIcon, background: st.color + '15', color: st.color }}>{st.icon}</div>
                <div style={s.heroStatVal}>{loading ? '—' : st.val}</div>
                <div style={s.heroStatLbl}>{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={s.mainSection}>
        {message.text && <div style={{ ...s.toast, background: message.type === 'success' ? '#F0FDFB' : '#FEF2F2', color: message.type === 'success' ? '#1A9E8F' : '#DC2626', borderColor: message.type === 'success' ? '#1A9E8F40' : '#DC262640' }}>{message.text}</div>}

        {/* Form Panel */}
        {showForm && (
          <div style={s.formCard}>
            <div style={s.formCardHeader}>
              <h3 style={s.formTitle}>{isEditing ? '✏️ Edit Driver' : '➕ Add New Driver'}</h3>
              <button style={s.closeBtn} onClick={resetForm}>✕ Cancel</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={s.formGrid}>
                {[
                  { name: 'username', label: 'Username', type: 'text', placeholder: 'e.g. ravi_kumar' },
                  { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
                  { name: 'email', label: 'Email Address', type: 'email', placeholder: 'driver@email.com' },
                  { name: 'mobileNumber', label: 'Mobile Number', type: 'number', placeholder: '9876543210' },
                  { name: 'vehicleModel', label: 'Vehicle Model', type: 'text', placeholder: 'e.g. Swift Dzire' },
                  { name: 'vehicleNumber', label: 'Vehicle Number', type: 'text', placeholder: 'e.g. KA 01 AB 1234' },
                ].map(field => (
                  <div key={field.name} style={s.formGroup}>
                    <label style={s.label}>{field.label}</label>
                    <input style={s.input} type={field.type} name={field.name} value={form[field.name]} onChange={handleChange}
                      placeholder={field.placeholder} disabled={isEditing && field.name === 'username'} required />
                  </div>
                ))}
              </div>
              <div style={s.formActions}>
                <button type="button" style={s.btnOutline} onClick={resetForm}>Cancel</button>
                <button type="submit" style={s.btnPrimary}>{isEditing ? '✅ Update Driver' : '➕ Add Driver'}</button>
              </div>
            </form>
          </div>
        )}

        {/* Search & Table */}
        <div style={s.tableHeader}>
          <div style={s.searchWrap}>
            <span>🔍</span>
            <input style={s.searchInput} placeholder="Search drivers by name, email or vehicle..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <span style={s.resultCount}>{filtered.length} driver{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {/* Driver Cards Grid */}
        {loading ? (
          <div style={s.loadingCell}>Loading drivers...</div>
        ) : filtered.length === 0 ? (
          <div style={s.emptyState}><span style={s.emptyIcon}>👨‍💼</span><div style={s.emptyTitle}>No drivers found</div></div>
        ) : (
          <div style={s.driversGrid}>
            {filtered.map((emp, i) => (
              <div key={emp.username} style={s.driverCard}>
                <div style={s.driverCardTop}>
                  <div style={{ ...s.driverAvatar, background: `hsl(${(i * 67) % 360},60%,45%)` }}>{emp.username?.[0]?.toUpperCase()}</div>
                  <div style={s.driverCardStatus}>
                    <span style={{ ...s.verifiedBadge, background: emp.verified ? '#1A9E8F18' : '#F59E0B18', color: emp.verified ? '#1A9E8F' : '#F59E0B' }}>
                      {emp.verified ? '✅ Verified' : '⏳ Pending'}
                    </span>
                    <span style={{ ...s.activeBadge, background: emp.active ? '#2563EB18' : '#E5E7EB', color: emp.active ? '#2563EB' : '#94A3B8' }}>
                      {emp.active ? '🟢 Active' : '⚫ Inactive'}
                    </span>
                  </div>
                </div>
                <div style={s.driverName}>{emp.username}</div>
                <div style={s.driverEmail}>{emp.email}</div>
                <div style={s.driverMeta}>
                  <div style={s.driverMetaItem}><span style={s.driverMetaIcon}>📱</span>{emp.mobileNumber}</div>
                  <div style={s.driverMetaItem}><span style={s.driverMetaIcon}>🚗</span>{emp.vehicleModel}</div>
                  <div style={s.driverMetaItem}><span style={s.driverMetaIcon}>🔢</span>{emp.vehicleNumber}</div>
                </div>
                <div style={s.driverCardActions}>
                  <button style={s.btnEdit} onClick={() => handleEdit(emp)}>✏️ Edit</button>
                  <button style={s.btnDelete} onClick={() => handleDelete(emp.username)}>🗑 Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

const s = {
  page: { minHeight: '100vh', background: '#F8FAFC', fontFamily: "'Plus Jakarta Sans','Segoe UI',sans-serif", color: '#0F172A' },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: '68px', background: '#0F172A', position: 'sticky', top: 0, zIndex: 100 },
  navBrand: { display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' },
  navLogoMark: { width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '16px' },
  navBrandName: { fontSize: '18px', fontWeight: '800', color: '#fff' },
  adminBadge: { background: '#1A9E8F20', color: '#5EEAD4', fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '100px', border: '1px solid #1A9E8F40' },
  navRight: { display: 'flex', gap: '10px' },
  btnGhost: { padding: '7px 14px', borderRadius: '8px', border: '1px solid #334155', background: 'transparent', color: '#94A3B8', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  btnPrimary: { padding: '10px 20px', borderRadius: '10px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', color: '#fff', border: 'none', fontSize: '14px', fontWeight: '700', cursor: 'pointer' },
  hero: { position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#0F172A,#1E293B)', padding: '48px 40px', borderBottom: '1px solid #334155' },
  heroBlob: { position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle,#2563EB15 0%,transparent 70%)', top: '-100px', right: '-50px', pointerEvents: 'none' },
  heroInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '40px', flexWrap: 'wrap' },
  heroChip: { display: 'inline-flex', gap: '8px', background: '#2563EB20', border: '1px solid #2563EB40', borderRadius: '100px', padding: '6px 16px', fontSize: '13px', fontWeight: '600', color: '#93C5FD', marginBottom: '16px' },
  heroHeading: { fontSize: '40px', fontWeight: '900', lineHeight: 1.1, color: '#fff', marginBottom: '10px', letterSpacing: '-0.8px' },
  heroAccent: { color: '#2563EB' },
  heroSub: { fontSize: '15px', color: '#94A3B8', lineHeight: 1.6, maxWidth: '400px' },
  heroStatsRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  heroStat: { background: '#ffffff08', border: '1px solid #334155', borderRadius: '16px', padding: '18px 24px', textAlign: 'center', minWidth: '120px' },
  heroStatIcon: { width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', margin: '0 auto 10px' },
  heroStatVal: { fontSize: '24px', fontWeight: '900', color: '#fff', marginBottom: '4px' },
  heroStatLbl: { fontSize: '11px', color: '#64748B', fontWeight: '600' },
  mainSection: { padding: '32px 40px 60px', maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' },
  toast: { padding: '12px 20px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px', fontWeight: '600', border: '1px solid' },
  formCard: { background: '#fff', borderRadius: '20px', padding: '28px', border: '1px solid #E5E7EB', marginBottom: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' },
  formCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  formTitle: { fontSize: '18px', fontWeight: '800', color: '#0F172A' },
  closeBtn: { background: '#F1F5F9', border: 'none', color: '#374151', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '20px' },
  formGroup: {},
  label: { display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '7px', textTransform: 'uppercase', letterSpacing: '0.3px' },
  input: { width: '100%', padding: '11px 13px', borderRadius: '10px', border: '1.5px solid #E5E7EB', fontSize: '14px', color: '#0F172A', background: '#F8FAFC', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' },
  formActions: { display: 'flex', gap: '12px', justifyContent: 'flex-end' },
  btnOutline: { padding: '10px 20px', borderRadius: '10px', border: '1.5px solid #E5E7EB', background: 'transparent', color: '#374151', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  tableHeader: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' },
  searchWrap: { display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', border: '1.5px solid #E5E7EB', borderRadius: '10px', padding: '10px 14px', flex: 1 },
  searchInput: { border: 'none', outline: 'none', fontSize: '14px', color: '#0F172A', background: 'transparent', flex: 1, fontFamily: 'inherit' },
  resultCount: { fontSize: '13px', color: '#94A3B8', fontWeight: '600', whiteSpace: 'nowrap' },
  loadingCell: { textAlign: 'center', padding: '60px', color: '#94A3B8', fontSize: '14px' },
  emptyState: { textAlign: 'center', padding: '60px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' },
  emptyIcon: { fontSize: '40px' },
  emptyTitle: { fontSize: '16px', fontWeight: '700', color: '#374151' },
  driversGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: '16px' },
  driverCard: { background: '#fff', borderRadius: '18px', padding: '22px', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', transition: 'all 0.2s' },
  driverCardTop: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' },
  driverAvatar: { width: '48px', height: '48px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '22px', fontWeight: '900' },
  driverCardStatus: { display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' },
  verifiedBadge: { fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '100px' },
  activeBadge: { fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '100px' },
  driverName: { fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '2px' },
  driverEmail: { fontSize: '12px', color: '#94A3B8', marginBottom: '14px' },
  driverMeta: { display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '16px' },
  driverMetaItem: { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: '#374151' },
  driverMetaIcon: { fontSize: '14px' },
  driverCardActions: { display: 'flex', gap: '8px' },
  btnEdit: { flex: 1, padding: '8px', borderRadius: '8px', border: '1.5px solid #E5E7EB', background: '#F8FAFC', color: '#374151', fontSize: '12px', fontWeight: '700', cursor: 'pointer' },
  btnDelete: { flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: '#FEF2F2', color: '#DC2626', fontSize: '12px', fontWeight: '700', cursor: 'pointer' },
}