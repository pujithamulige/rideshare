import React, { useEffect, useState } from 'react'
import { getAllRoutes, addRoute, editRoute, deleteRoute } from '../../services/RouteService'
import { useNavigate } from 'react-router-dom'

export default function ManageRoutes() {
  const navigate = useNavigate()
  const [routes, setRoutes] = useState([])
  const [form, setForm] = useState({ startPoint: '', endPoint: '', distance: '' })
  const [editId, setEditId] = useState(null)
  const [message, setMessage] = useState({ text: '', type: '' })
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')

  useEffect(() => { fetchRoutes() }, [])

  const fetchRoutes = () => {
    setLoading(true)
    getAllRoutes().then(res => { setRoutes(res.data); setLoading(false) }).catch(() => setLoading(false))
  }

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    try {
      if (editId) { await editRoute(editId, form); setMessage({ text: 'Route updated successfully!', type: 'success' }) }
      else { await addRoute(form); setMessage({ text: 'New route added!', type: 'success' }) }
      setForm({ startPoint: '', endPoint: '', distance: '' })
      setEditId(null)
      setShowForm(false)
      fetchRoutes()
    } catch { setMessage({ text: 'Operation failed!', type: 'error' }) }
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const handleEdit = route => { setForm({ startPoint: route.startPoint, endPoint: route.endPoint, distance: route.distance }); setEditId(route.routeId); setShowForm(true); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  const handleDelete = async id => {
    if (!window.confirm('Delete this route?')) return
    await deleteRoute(id)
    setMessage({ text: 'Route deleted.', type: 'success' })
    fetchRoutes()
    setTimeout(() => setMessage({ text: '', type: '' }), 3000)
  }

  const filtered = routes.filter(r =>
    search === '' || r.startPoint?.toLowerCase().includes(search.toLowerCase()) || r.endPoint?.toLowerCase().includes(search.toLowerCase())
  )

  const totalDistance = routes.reduce((acc, r) => acc + (parseFloat(r.distance) || 0), 0)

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
          <button style={s.btnPrimary} onClick={() => { setShowForm(true); setEditId(null); setForm({ startPoint: '', endPoint: '', distance: '' }) }}>+ Add Route</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBlob} />
        <div style={s.heroInner}>
          <div>
            <div style={s.heroChip}>🗺️ Route Management</div>
            <h1 style={s.heroHeading}>Manage <span style={s.heroAccent}>Routes</span></h1>
            <p style={s.heroSub}>Define, update, and manage all carpool routes across the platform.</p>
          </div>
          <div style={s.heroStatsRow}>
            {[
              { label: 'Total Routes', val: routes.length, icon: '🛣️', color: '#1A9E8F' },
              { label: 'Total Distance', val: `${totalDistance.toFixed(0)}km`, icon: '📏', color: '#2563EB' },
              { label: 'Avg Distance', val: routes.length ? `${(totalDistance / routes.length).toFixed(1)}km` : '—', icon: '📊', color: '#7C3AED' },
              { label: 'Cities Covered', val: new Set([...routes.map(r => r.startPoint), ...routes.map(r => r.endPoint)]).size || 0, icon: '🏙️', color: '#F59E0B' },
            ].map((st, i) => (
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
        {message.text && <div style={{ ...s.toast, background: message.type === 'success' ? '#F0FDFB' : '#FEF2F2', color: message.type === 'success' ? '#1A9E8F' : '#DC2626', border: `1px solid ${message.type === 'success' ? '#1A9E8F' : '#DC2626'}40` }}>{message.text}</div>}

        {showForm && (
          <div style={s.formCard}>
            <div style={s.formCardHeader}>
              <h3 style={s.formTitle}>{editId ? '✏️ Edit Route' : '🗺️ Add New Route'}</h3>
              <button style={s.closeBtn} onClick={() => { setShowForm(false); setEditId(null); setForm({ startPoint: '', endPoint: '', distance: '' }) }}>✕ Cancel</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div style={s.formGrid}>
                <div style={s.formGroup}>
                  <label style={s.label}>Start Point</label>
                  <input style={s.input} type="text" name="startPoint" value={form.startPoint} onChange={handleChange} placeholder="e.g. HSR Layout" required />
                </div>
                <div style={s.formGroup}>
                  <label style={s.label}>End Point</label>
                  <input style={s.input} type="text" name="endPoint" value={form.endPoint} onChange={handleChange} placeholder="e.g. Whitefield" required />
                </div>
                <div style={s.formGroup}>
                  <label style={s.label}>Distance (km)</label>
                  <input style={s.input} type="number" name="distance" value={form.distance} onChange={handleChange} placeholder="e.g. 18" required />
                </div>
              </div>
              {form.startPoint && form.endPoint && (
                <div style={s.routePreview}>
                  <div style={s.previewLabel}>Route Preview</div>
                  <div style={s.previewRoute}>
                    <span style={s.previewFrom}>{form.startPoint}</span>
                    <div style={s.previewArrowWrap}><div style={s.previewLine} /><span style={s.previewArrow}>→</span></div>
                    <span style={s.previewTo}>{form.endPoint}</span>
                    {form.distance && <span style={s.previewDist}>📏 {form.distance} km</span>}
                  </div>
                </div>
              )}
              <div style={s.formActions}>
                <button type="button" style={s.btnOutline} onClick={() => { setShowForm(false); setEditId(null) }}>Cancel</button>
                <button type="submit" style={s.btnPrimary}>{editId ? '✅ Update Route' : '➕ Add Route'}</button>
              </div>
            </form>
          </div>
        )}

        <div style={s.tableHeader}>
          <div style={s.searchWrap}>
            <span>🔍</span>
            <input style={s.searchInput} placeholder="Search routes by start or end point..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <span style={s.resultCount}>{filtered.length} route{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {loading ? (
          <div style={s.loadingCell}>Loading routes...</div>
        ) : filtered.length === 0 ? (
          <div style={s.emptyState}><span style={s.emptyIcon}>🗺️</span><div style={s.emptyTitle}>No routes found</div></div>
        ) : (
          <div style={s.routesGrid}>
            {filtered.map((route, i) => {
              const estimatedFare = (parseFloat(route.distance) * 4.5).toFixed(0)
              const estimatedTime = Math.round(parseFloat(route.distance) * 2.5)
              const colors = ['#1A9E8F', '#2563EB', '#7C3AED', '#F59E0B', '#DC2626']
              const color = colors[i % colors.length]
              return (
                <div key={route.routeId} style={{ ...s.routeCard, borderTop: `4px solid ${color}` }}>
                  <div style={s.routeCardHeader}>
                    <span style={s.routeId}>Route #{route.routeId}</span>
                    <div style={s.routeCardActions}>
                      <button style={s.btnIconEdit} onClick={() => handleEdit(route)}>✏️</button>
                      <button style={s.btnIconDelete} onClick={() => handleDelete(route.routeId)}>🗑</button>
                    </div>
                  </div>
                  <div style={s.routeVisual}>
                    <div style={s.routePointWrap}>
                      <div style={{ ...s.routeDot, background: color }} />
                      <div style={s.routePointLabel}>{route.startPoint}</div>
                    </div>
                    <div style={{ ...s.routeVertLine, borderColor: color + '40' }} />
                    <div style={s.routePointWrap}>
                      <div style={{ ...s.routeDot, background: color, opacity: 0.6 }} />
                      <div style={s.routePointLabel}>{route.endPoint}</div>
                    </div>
                  </div>
                  <div style={s.routeMeta}>
                    <div style={s.routeMetaItem}><span style={s.routeMetaIcon}>📏</span><span style={s.routeMetaVal}>{route.distance} km</span></div>
                    <div style={s.routeMetaItem}><span style={s.routeMetaIcon}>⏱️</span><span style={s.routeMetaVal}>~{estimatedTime} min</span></div>
                    <div style={s.routeMetaItem}><span style={s.routeMetaIcon}>💰</span><span style={s.routeMetaVal}>₹{estimatedFare}</span></div>
                  </div>
                </div>
              )
            })}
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
  heroBlob: { position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle,#1A9E8F15 0%,transparent 70%)', top: '-100px', right: '-50px', pointerEvents: 'none' },
  heroInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '40px', flexWrap: 'wrap' },
  heroChip: { display: 'inline-flex', gap: '8px', background: '#1A9E8F20', border: '1px solid #1A9E8F40', borderRadius: '100px', padding: '6px 16px', fontSize: '13px', fontWeight: '600', color: '#5EEAD4', marginBottom: '16px' },
  heroHeading: { fontSize: '40px', fontWeight: '900', lineHeight: 1.1, color: '#fff', marginBottom: '10px', letterSpacing: '-0.8px' },
  heroAccent: { color: '#1A9E8F' },
  heroSub: { fontSize: '15px', color: '#94A3B8', lineHeight: 1.6, maxWidth: '400px' },
  heroStatsRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  heroStat: { background: '#ffffff08', border: '1px solid #334155', borderRadius: '16px', padding: '18px 24px', textAlign: 'center', minWidth: '120px' },
  heroStatIcon: { width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', margin: '0 auto 10px' },
  heroStatVal: { fontSize: '24px', fontWeight: '900', color: '#fff', marginBottom: '4px' },
  heroStatLbl: { fontSize: '11px', color: '#64748B', fontWeight: '600' },
  mainSection: { padding: '32px 40px 60px', maxWidth: '1200px', margin: '0 auto', width: '100%', boxSizing: 'border-box' },
  toast: { padding: '12px 20px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px', fontWeight: '600' },
  formCard: { background: '#fff', borderRadius: '20px', padding: '28px', border: '1px solid #E5E7EB', marginBottom: '24px', boxShadow: '0 4px 20px rgba(0,0,0,0.06)' },
  formCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' },
  formTitle: { fontSize: '18px', fontWeight: '800', color: '#0F172A' },
  closeBtn: { background: '#F1F5F9', border: 'none', color: '#374151', padding: '8px 14px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '600' },
  formGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '16px' },
  formGroup: {},
  label: { display: 'block', fontSize: '12px', fontWeight: '700', color: '#374151', marginBottom: '7px', textTransform: 'uppercase', letterSpacing: '0.3px' },
  input: { width: '100%', padding: '11px 13px', borderRadius: '10px', border: '1.5px solid #E5E7EB', fontSize: '14px', color: '#0F172A', background: '#F8FAFC', outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit' },
  routePreview: { background: 'linear-gradient(135deg,#F0FDFB,#EFF6FF)', borderRadius: '14px', padding: '16px 20px', marginBottom: '20px', border: '1px solid #E5E7EB' },
  previewLabel: { fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', marginBottom: '12px' },
  previewRoute: { display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' },
  previewFrom: { background: '#1A9E8F', color: '#fff', padding: '6px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '700' },
  previewArrowWrap: { display: 'flex', alignItems: 'center', gap: '4px' },
  previewLine: { height: '2px', width: '24px', background: '#CBD5E1' },
  previewArrow: { fontSize: '16px', color: '#64748B' },
  previewTo: { background: '#2563EB', color: '#fff', padding: '6px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '700' },
  previewDist: { background: '#fff', color: '#374151', padding: '6px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', border: '1px solid #E5E7EB' },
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
  routesGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: '16px' },
  routeCard: { background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)', transition: 'all 0.2s' },
  routeCardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  routeId: { fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px' },
  routeCardActions: { display: 'flex', gap: '6px' },
  btnIconEdit: { width: '30px', height: '30px', borderRadius: '8px', border: '1px solid #E5E7EB', background: '#F8FAFC', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  btnIconDelete: { width: '30px', height: '30px', borderRadius: '8px', border: 'none', background: '#FEF2F2', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  routeVisual: { marginBottom: '16px' },
  routePointWrap: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' },
  routeDot: { width: '12px', height: '12px', borderRadius: '50%', flexShrink: 0 },
  routePointLabel: { fontSize: '15px', fontWeight: '700', color: '#0F172A' },
  routeVertLine: { width: '0', height: '20px', borderLeft: '2px dashed', marginLeft: '5px', marginBottom: '4px' },
  routeMeta: { display: 'flex', gap: '0', background: '#F8FAFC', borderRadius: '10px', overflow: 'hidden' },
  routeMetaItem: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '10px 6px', borderRight: '1px solid #E5E7EB', gap: '4px' },
  routeMetaIcon: { fontSize: '14px' },
  routeMetaVal: { fontSize: '12px', fontWeight: '700', color: '#374151' },
}