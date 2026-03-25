import React, { useEffect, useState } from 'react'
import { getAllBookings, deleteBooking } from '../../services/BookingService'
import { useNavigate } from 'react-router-dom'

export default function ManageBookings() {
  const navigate = useNavigate()
  const [bookings, setBookings] = useState([])
  const [message, setMessage] = useState('')
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchBookings() }, [])

  const fetchBookings = () => {
    setLoading(true)
    getAllBookings().then(res => { setBookings(res.data); setLoading(false) }).catch(() => setLoading(false))
  }

  const handleDelete = async id => {
    if (!window.confirm('Remove this booking?')) return
    await deleteBooking(id)
    setMessage('Booking removed successfully.')
    fetchBookings()
    setTimeout(() => setMessage(''), 3000)
  }

  const statusColor = { 'Confirmed': '#1A9E8F', 'Pending': '#F59E0B', 'Completed': '#2563EB', 'Cancelled': '#DC2626' }

  const filtered = bookings.filter(b => {
    const matchSearch = search === '' ||
      b.customer?.customerName?.toLowerCase().includes(search.toLowerCase()) ||
      b.employee?.username?.toLowerCase().includes(search.toLowerCase()) ||
      b.route?.startPoint?.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'All' || b.status === filterStatus
    return matchSearch && matchStatus
  })

  const stats = [
    { label: 'Total Bookings', val: bookings.length, icon: '📅', color: '#2563EB' },
    { label: 'Confirmed', val: bookings.filter(b => b.status === 'Confirmed').length, icon: '✅', color: '#1A9E8F' },
    { label: 'Pending', val: bookings.filter(b => b.status === 'Pending').length, icon: '⏳', color: '#F59E0B' },
    { label: 'Completed', val: bookings.filter(b => b.status === 'Completed').length, icon: '🏁', color: '#7C3AED' },
  ]

  return (
    <div style={s.page}>
      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.navBrand} onClick={() => navigate('/admin/dashboard')}>
          <div style={s.navLogoMark}>R</div>
          <span style={s.navBrandName}>RideShare</span>
          <span style={s.adminBadge}>Admin</span>
        </div>
        <button style={s.btnGhost} onClick={() => navigate('/admin/dashboard')}>← Dashboard</button>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBlob} />
        <div style={s.heroInner}>
          <div>
            <div style={s.heroChip}>📅 Booking Management</div>
            <h1 style={s.heroHeading}>All <span style={s.heroAccent}>Bookings</span></h1>
            <p style={s.heroSub}>Monitor, manage, and control all ride bookings across the platform in real-time.</p>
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

      {/* TABLE SECTION */}
      <section style={s.tableSection}>
        {message && (
          <div style={s.toast}>{message}</div>
        )}

        {/* Filters */}
        <div style={s.filtersBar}>
          <div style={s.searchWrap}>
            <span style={s.searchIcon}>🔍</span>
            <input style={s.searchInput} placeholder="Search by customer, driver, or route..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div style={s.filterPills}>
            {['All', 'Confirmed', 'Pending', 'In Progress', 'Completed'].map(st => (
              <button key={st} style={{ ...s.filterPill, ...(filterStatus === st ? s.filterPillActive : {}) }}
                onClick={() => setFilterStatus(st)}>{st}</button>
            ))}
          </div>
          <div style={s.filterRight}>
            <span style={s.resultCount}>{filtered.length} result{filtered.length !== 1 ? 's' : ''}</span>
          </div>
        </div>

        {/* Table */}
        <div style={s.tableCard}>
          <table style={s.table}>
            <thead>
              <tr style={s.tableHead}>
                {['Booking ID', 'Customer', 'Driver', 'Route', 'Date & Time', 'Seats', 'Status', 'Actions'].map(h => (
                  <th key={h} style={s.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={8} style={s.loadingCell}><div style={s.loadingSpinner}>Loading bookings...</div></td></tr>
              ) : filtered.length === 0 ? (
                <tr><td colSpan={8} style={s.emptyCell}>
                  <div style={s.emptyState}>
                    <span style={s.emptyIcon}>📭</span>
                    <div style={s.emptyTitle}>No bookings found</div>
                    <div style={s.emptySub}>Try adjusting your search or filter</div>
                  </div>
                </td></tr>
              ) : filtered.map((b, i) => (
                <tr key={b.bookingId} style={{ ...s.tableRow, background: i % 2 === 0 ? '#fff' : '#FAFAFA' }}
                  onMouseEnter={e => e.currentTarget.style.background = '#F0FDFB'}
                  onMouseLeave={e => e.currentTarget.style.background = i % 2 === 0 ? '#fff' : '#FAFAFA'}>
                  <td style={s.td}><span style={s.idBadge}>#{b.bookingId}</span></td>
                  <td style={s.td}>
                    <div style={s.avatarRow}>
                      <div style={s.miniAvatar}>{b.customer?.customerName?.[0]?.toUpperCase()}</div>
                      <span style={s.customerName}>{b.customer?.customerName}</span>
                    </div>
                  </td>
                  <td style={s.td}>
                    <div style={s.driverRow}>
                      <div style={{ ...s.miniAvatar, background: 'linear-gradient(135deg,#2563EB,#7C3AED)' }}>{b.employee?.username?.[0]?.toUpperCase()}</div>
                      <span style={s.customerName}>{b.employee?.username}</span>
                    </div>
                  </td>
                  <td style={s.td}>
                    <div style={s.routeCell}>
                      <div style={s.routeFrom}>{b.route?.startPoint}</div>
                      <div style={s.routeArrow}>→</div>
                      <div style={s.routeTo}>{b.route?.endPoint}</div>
                    </div>
                  </td>
                  <td style={s.td}>
                    <div style={s.dateText}>📅 {b.bookingDate}</div>
                    <div style={s.timeText}>⏰ {b.bookingTime}</div>
                  </td>
                  <td style={s.td}><span style={s.seatBadge}>💺 {b.seatCount}</span></td>
                  <td style={s.td}>
                    <span style={{ ...s.statusPill, background: (statusColor[b.status] || '#374151') + '18', color: statusColor[b.status] || '#374151' }}>
                      {b.status}
                    </span>
                  </td>
                  <td style={s.td}>
                    <button style={s.btnDelete} onClick={() => handleDelete(b.bookingId)}>Remove</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
  btnGhost: { padding: '7px 14px', borderRadius: '8px', border: '1px solid #334155', background: 'transparent', color: '#94A3B8', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  hero: { position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#0F172A,#1E293B)', padding: '48px 40px', borderBottom: '1px solid #334155' },
  heroBlob: { position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle,#7C3AED15 0%,transparent 70%)', top: '-100px', right: '-50px', pointerEvents: 'none' },
  heroInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '40px', flexWrap: 'wrap' },
  heroChip: { display: 'inline-flex', gap: '8px', background: '#7C3AED20', border: '1px solid #7C3AED40', borderRadius: '100px', padding: '6px 16px', fontSize: '13px', fontWeight: '600', color: '#C4B5FD', marginBottom: '16px' },
  heroHeading: { fontSize: '40px', fontWeight: '900', lineHeight: 1.1, color: '#fff', marginBottom: '10px', letterSpacing: '-0.8px' },
  heroAccent: { color: '#7C3AED' },
  heroSub: { fontSize: '15px', color: '#94A3B8', lineHeight: 1.6, maxWidth: '400px' },
  heroStatsRow: { display: 'flex', gap: '12px', flexWrap: 'wrap' },
  heroStat: { background: '#ffffff08', border: '1px solid #334155', borderRadius: '16px', padding: '18px 24px', textAlign: 'center', minWidth: '120px' },
  heroStatIcon: { width: '36px', height: '36px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', margin: '0 auto 10px' },
  heroStatVal: { fontSize: '24px', fontWeight: '900', color: '#fff', marginBottom: '4px' },
  heroStatLbl: { fontSize: '11px', color: '#64748B', fontWeight: '600' },
  tableSection: { padding: '32px 40px 60px', maxWidth: '1400px', margin: '0 auto', width: '100%', boxSizing: 'border-box' },
  toast: { background: '#F0FDFB', border: '1px solid #1A9E8F40', color: '#1A9E8F', padding: '12px 20px', borderRadius: '10px', marginBottom: '20px', fontSize: '14px', fontWeight: '600' },
  filtersBar: { display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px', flexWrap: 'wrap' },
  searchWrap: { display: 'flex', alignItems: 'center', gap: '8px', background: '#fff', border: '1.5px solid #E5E7EB', borderRadius: '10px', padding: '10px 14px', flex: 1, minWidth: '240px' },
  searchIcon: { fontSize: '16px' },
  searchInput: { border: 'none', outline: 'none', fontSize: '14px', color: '#0F172A', background: 'transparent', flex: 1, fontFamily: 'inherit' },
  filterPills: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
  filterPill: { padding: '8px 14px', borderRadius: '8px', border: '1.5px solid #E5E7EB', background: '#fff', color: '#64748B', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' },
  filterPillActive: { background: '#0F172A', color: '#fff', borderColor: '#0F172A' },
  filterRight: { marginLeft: 'auto' },
  resultCount: { fontSize: '13px', color: '#94A3B8', fontWeight: '600' },
  tableCard: { background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { background: '#F8FAFC' },
  th: { padding: '14px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #E5E7EB', whiteSpace: 'nowrap' },
  tableRow: { borderBottom: '1px solid #F3F4F6', transition: 'background 0.15s' },
  td: { padding: '14px 16px', verticalAlign: 'middle' },
  loadingCell: { textAlign: 'center', padding: '60px', color: '#94A3B8', fontSize: '14px' },
  loadingSpinner: { color: '#94A3B8' },
  emptyCell: { textAlign: 'center', padding: '60px' },
  emptyState: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' },
  emptyIcon: { fontSize: '40px' },
  emptyTitle: { fontSize: '16px', fontWeight: '700', color: '#374151' },
  emptySub: { fontSize: '13px', color: '#94A3B8' },
  idBadge: { background: '#F1F5F9', color: '#374151', fontSize: '12px', fontWeight: '700', padding: '5px 10px', borderRadius: '8px', fontFamily: 'monospace' },
  avatarRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  miniAvatar: { width: '28px', height: '28px', borderRadius: '50%', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '12px', fontWeight: '800', flexShrink: 0 },
  driverRow: { display: 'flex', alignItems: 'center', gap: '8px' },
  customerName: { fontSize: '13px', fontWeight: '600', color: '#0F172A' },
  routeCell: { display: 'flex', alignItems: 'center', gap: '4px', flexWrap: 'nowrap' },
  routeFrom: { fontSize: '12px', fontWeight: '700', color: '#1A9E8F', background: '#F0FDFB', padding: '3px 8px', borderRadius: '6px' },
  routeArrow: { fontSize: '12px', color: '#94A3B8' },
  routeTo: { fontSize: '12px', fontWeight: '700', color: '#2563EB', background: '#EFF6FF', padding: '3px 8px', borderRadius: '6px' },
  dateText: { fontSize: '12px', fontWeight: '600', color: '#374151', marginBottom: '2px' },
  timeText: { fontSize: '11px', color: '#94A3B8' },
  seatBadge: { fontSize: '12px', fontWeight: '600', color: '#374151' },
  statusPill: { fontSize: '11px', fontWeight: '700', padding: '5px 12px', borderRadius: '100px', whiteSpace: 'nowrap' },
  btnDelete: { padding: '7px 14px', borderRadius: '8px', border: 'none', background: '#FEF2F2', color: '#DC2626', fontSize: '12px', fontWeight: '700', cursor: 'pointer' },
}