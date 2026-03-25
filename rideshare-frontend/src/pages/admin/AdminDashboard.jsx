import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function AdminDashboard() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  const adminCards = [
    { icon: '👨‍💼', label: 'Manage Employees', sub: 'Add, edit & remove drivers', path: '/admin/employees', accent: '#2563EB', count: '48 Drivers', bg: 'linear-gradient(135deg,#EFF6FF,#DBEAFE)' },
    { icon: '🗺️', label: 'Manage Routes', sub: 'Configure all routes', path: '/admin/routes', accent: '#1A9E8F', count: '24 Routes', bg: 'linear-gradient(135deg,#F0FDFB,#CCFBF1)' },
    { icon: '📅', label: 'Manage Bookings', sub: 'View & manage all bookings', path: '/admin/bookings', accent: '#7C3AED', count: '132 Active', bg: 'linear-gradient(135deg,#F5F3FF,#EDE9FE)' },
    { icon: '📊', label: 'Analytics', sub: 'Rides, revenue & trends', path: '/admin/analytics', accent: '#F59E0B', count: 'Live Data', bg: 'linear-gradient(135deg,#FFFBEB,#FEF3C7)' },
    { icon: '📝', label: 'Complaints', sub: 'Handle customer issues', path: '/admin/complaints', accent: '#DC2626', count: '5 Open', bg: 'linear-gradient(135deg,#FFF1F2,#FFE4E6)' },
    { icon: '⚙️', label: 'Settings', sub: 'System configuration', path: '/admin/settings', accent: '#374151', count: 'Config', bg: 'linear-gradient(135deg,#F9FAFB,#F3F4F6)' },
  ]

  const platformStats = [
    { label: 'Total Rides Today', val: '286', icon: '🚗', color: '#2563EB', change: '+12%' },
    { label: 'Active Drivers', val: '34', icon: '👨‍💼', color: '#1A9E8F', change: '↑ 3 online' },
    { label: 'Revenue (Month)', val: '₹1.4L', icon: '💰', color: '#F59E0B', change: '+8% vs last' },
    { label: 'Open Complaints', val: '5', icon: '📝', color: '#DC2626', change: '↓ 2 resolved' },
  ]

  const recentBookings = [
    { id: 'BK001', customer: 'Ananya M.', route: 'HSR → Whitefield', driver: 'Ravi K.', status: 'Confirmed', time: '9:00 AM' },
    { id: 'BK002', customer: 'Siddharth P.', route: 'Koramangala → MG Road', driver: 'Priya S.', status: 'In Progress', time: '8:45 AM' },
    { id: 'BK003', customer: 'Meera R.', route: 'Indiranagar → Electronic City', driver: 'Amit J.', status: 'Pending', time: '10:00 AM' },
    { id: 'BK004', customer: 'Kiran D.', route: 'BTM Layout → Marathahalli', driver: 'Deepa N.', status: 'Completed', time: 'Yesterday' },
  ]

  const statusColor = { 'Confirmed': '#1A9E8F', 'In Progress': '#2563EB', 'Pending': '#F59E0B', 'Completed': '#374151' }

  return (
    <div style={s.page}>
      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.navBrand}>
          <div style={s.navLogoMark}>R</div>
          <span style={s.navBrandName}>RideShare</span>
          <span style={s.adminBadge}>Admin</span>
        </div>
        <div style={s.navCenter}>
          {[['Overview', '#'], ['Employees', '/admin/employees'], ['Routes', '/admin/routes'], ['Bookings', '/admin/bookings']].map(([lnk, path], i) => (
            <span key={i} style={{ ...s.navLink, ...(i === 0 ? s.navLinkActive : {}) }}
              onClick={() => navigate(path)}>{lnk}</span>
          ))}
        </div>
        <div style={s.navRight}>
          <button style={s.btnOutline} onClick={() => navigate('/')}>← User View</button>
          <button style={s.btnLogout} onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBlob} />
        <div style={s.heroInner}>
          <div>
            <div style={s.heroChip}>🔧 Admin Control Center</div>
            <h1 style={s.heroHeading}>Welcome back,<br /><span style={s.heroAccent}>Administrator</span></h1>
            <p style={s.heroSub}>Everything you need to manage your RideShare platform — all in one place. Monitor rides, manage teams, resolve issues.</p>
            <div style={s.heroCtas}>
              <button style={s.btnPrimary} onClick={() => navigate('/admin/bookings')}>View All Bookings →</button>
              <button style={s.btnGhost} onClick={() => navigate('/admin/employees')}>Manage Drivers</button>
            </div>
          </div>
          <div style={s.heroStatsRow}>
            {[['286', 'Rides Today'], ['34/48', 'Drivers Active'], ['₹1.4L', 'Monthly Revenue'], ['98%', 'Satisfaction']].map(([val, lbl], i) => (
              <div key={i} style={s.heroStat}>
                <div style={s.heroStatVal}>{val}</div>
                <div style={s.heroStatLbl}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM STATS */}
      <section style={s.statsSection}>
        <div style={s.statsGrid}>
          {platformStats.map((st, i) => (
            <div key={i} style={s.statCard}>
              <div style={s.statTop}>
                <div style={{ ...s.statIconWrap, background: st.color + '15', color: st.color }}>{st.icon}</div>
                <span style={{ ...s.statChange, color: st.change.includes('↑') || st.change.includes('+') ? '#1A9E8F' : '#DC2626' }}>{st.change}</span>
              </div>
              <div style={{ ...s.statVal, color: st.color }}>{st.val}</div>
              <div style={s.statLabel}>{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN */}
      <section style={s.mainSection}>
        <div style={s.mainGrid}>
          {/* Admin Cards */}
          <div style={s.leftCol}>
            <h2 style={s.sectionTitle}>Management Modules</h2>
            <div style={s.cardsGrid}>
              {adminCards.map((c, i) => (
                <div key={i} style={{ ...s.adminCard, background: c.bg, border: `1px solid ${c.accent}20` }}
                  onClick={() => navigate(c.path)}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = `0 12px 32px ${c.accent}20` }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 1px 4px rgba(0,0,0,0.04)' }}>
                  <div style={s.adminCardTop}>
                    <div style={{ ...s.adminCardIcon, background: c.accent + '18', color: c.accent }}>{c.icon}</div>
                    <span style={{ ...s.adminCardCount, color: c.accent }}>{c.count}</span>
                  </div>
                  <div style={s.adminCardLabel}>{c.label}</div>
                  <div style={s.adminCardSub}>{c.sub}</div>
                  <div style={{ ...s.adminCardArrow, color: c.accent }}>Go →</div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Bookings */}
          <div style={s.rightCol}>
            <h2 style={s.sectionTitle}>Recent Bookings</h2>
            <div style={s.tableCard}>
              <table style={s.table}>
                <thead>
                  <tr style={s.tableHead}>
                    <th style={s.th}>ID</th>
                    <th style={s.th}>Customer</th>
                    <th style={s.th}>Route</th>
                    <th style={s.th}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBookings.map((b, i) => (
                    <tr key={i} style={{ ...s.tableRow, background: i % 2 === 0 ? '#fff' : '#F8FAFC' }}>
                      <td style={s.td}><span style={s.idBadge}>{b.id}</span></td>
                      <td style={s.td}>
                        <div style={s.customerName}>{b.customer}</div>
                        <div style={s.customerDriver}>👤 {b.driver}</div>
                      </td>
                      <td style={s.td}>
                        <div style={s.routeText}>{b.route}</div>
                        <div style={s.timeText}>⏰ {b.time}</div>
                      </td>
                      <td style={s.td}>
                        <span style={{ ...s.statusPill, background: statusColor[b.status] + '18', color: statusColor[b.status] }}>{b.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={s.tableFooter}>
                <button style={s.viewAllBtn} onClick={() => navigate('/admin/bookings')}>View All Bookings →</button>
              </div>
            </div>

            {/* Quick alerts */}
            <div style={s.alertCard}>
              <div style={s.alertTitle}>🔔 Alerts & Notifications</div>
              {[
                { msg: '5 complaints awaiting response', color: '#DC2626' },
                { msg: 'Driver Ravi Kumar not checked in today', color: '#F59E0B' },
                { msg: 'New route request: Whitefield → Airport', color: '#2563EB' },
              ].map((a, i) => (
                <div key={i} style={{ ...s.alertItem, borderLeft: `3px solid ${a.color}` }}>
                  <span style={s.alertMsg}>{a.msg}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer style={s.footer}>
        <div style={s.footerInner}>
          <span style={s.footerBrand}>⚡ RideShare Admin</span>
          <span style={s.footerCopy}>© 2025 RideShare. Admin Panel v2.0</span>
        </div>
      </footer>
    </div>
  )
}

const s = {
  page: { minHeight: '100vh', background: '#F8FAFC', fontFamily: "'Plus Jakarta Sans','Segoe UI',sans-serif", color: '#0F172A' },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: '68px', background: '#0F172A', position: 'sticky', top: 0, zIndex: 100 },
  navBrand: { display: 'flex', alignItems: 'center', gap: '10px' },
  navLogoMark: { width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '16px' },
  navBrandName: { fontSize: '18px', fontWeight: '800', color: '#fff', letterSpacing: '-0.3px' },
  adminBadge: { background: '#1A9E8F20', color: '#5EEAD4', fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '100px', border: '1px solid #1A9E8F40' },
  navCenter: { display: 'flex', gap: '4px' },
  navLink: { padding: '6px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#94A3B8', cursor: 'pointer' },
  navLinkActive: { background: '#ffffff15', color: '#fff' },
  navRight: { display: 'flex', gap: '10px' },
  btnOutline: { padding: '7px 14px', borderRadius: '8px', border: '1px solid #334155', background: 'transparent', color: '#94A3B8', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  btnLogout: { padding: '7px 14px', borderRadius: '8px', border: 'none', background: '#DC262620', color: '#FCA5A5', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  hero: { position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#0F172A 0%,#1E293B 60%,#0F172A 100%)', padding: '60px 40px 70px', borderBottom: '1px solid #334155' },
  heroBlob: { position: 'absolute', width: '500px', height: '500px', borderRadius: '50%', background: 'radial-gradient(circle,#1A9E8F15 0%,transparent 70%)', top: '-150px', right: '-100px', pointerEvents: 'none' },
  heroInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '40px', flexWrap: 'wrap' },
  heroChip: { display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#1A9E8F20', border: '1px solid #1A9E8F40', borderRadius: '100px', padding: '6px 16px', fontSize: '13px', fontWeight: '600', color: '#5EEAD4', marginBottom: '20px' },
  heroHeading: { fontSize: '48px', fontWeight: '900', lineHeight: 1.1, color: '#fff', marginBottom: '16px', letterSpacing: '-1px' },
  heroAccent: { color: '#1A9E8F' },
  heroSub: { fontSize: '16px', color: '#94A3B8', lineHeight: 1.7, marginBottom: '28px', maxWidth: '500px' },
  heroCtas: { display: 'flex', gap: '12px' },
  btnPrimary: { padding: '12px 24px', borderRadius: '12px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', color: '#fff', border: 'none', fontSize: '14px', fontWeight: '700', cursor: 'pointer' },
  btnGhost: { padding: '12px 24px', borderRadius: '12px', border: '1px solid #334155', background: 'transparent', color: '#94A3B8', fontSize: '14px', fontWeight: '600', cursor: 'pointer' },
  heroStatsRow: { display: 'flex', gap: '0', border: '1px solid #334155', borderRadius: '16px', overflow: 'hidden' },
  heroStat: { padding: '20px 28px', borderRight: '1px solid #334155', textAlign: 'center', background: '#ffffff05', lastChild: { borderRight: 'none' } },
  heroStatVal: { fontSize: '26px', fontWeight: '900', color: '#fff', marginBottom: '4px' },
  heroStatLbl: { fontSize: '12px', color: '#64748B', fontWeight: '600' },
  statsSection: { padding: '32px 40px' },
  statsGrid: { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' },
  statCard: { background: '#fff', borderRadius: '16px', padding: '22px 24px', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  statTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  statIconWrap: { width: '40px', height: '40px', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px' },
  statChange: { fontSize: '11px', fontWeight: '700' },
  statVal: { fontSize: '28px', fontWeight: '900', marginBottom: '4px', letterSpacing: '-0.5px' },
  statLabel: { fontSize: '13px', color: '#94A3B8', fontWeight: '600' },
  mainSection: { padding: '0 40px 40px' },
  mainGrid: { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 420px', gap: '24px' },
  leftCol: {},
  rightCol: {},
  sectionTitle: { fontSize: '18px', fontWeight: '800', color: '#0F172A', marginBottom: '16px' },
  cardsGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '14px' },
  adminCard: { borderRadius: '18px', padding: '22px', cursor: 'pointer', transition: 'all 0.25s', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  adminCardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' },
  adminCardIcon: { width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px' },
  adminCardCount: { fontSize: '12px', fontWeight: '700' },
  adminCardLabel: { fontSize: '15px', fontWeight: '800', color: '#0F172A', marginBottom: '6px' },
  adminCardSub: { fontSize: '12px', color: '#64748B', marginBottom: '14px' },
  adminCardArrow: { fontSize: '13px', fontWeight: '700' },
  tableCard: { background: '#fff', borderRadius: '16px', border: '1px solid #E5E7EB', overflow: 'hidden', marginBottom: '16px' },
  table: { width: '100%', borderCollapse: 'collapse' },
  tableHead: { background: '#F8FAFC' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: '11px', fontWeight: '700', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.5px', borderBottom: '1px solid #E5E7EB' },
  tableRow: { borderBottom: '1px solid #F3F4F6' },
  td: { padding: '14px 16px', verticalAlign: 'middle' },
  idBadge: { background: '#F1F5F9', color: '#374151', fontSize: '11px', fontWeight: '700', padding: '4px 8px', borderRadius: '6px', fontFamily: 'monospace' },
  customerName: { fontSize: '13px', fontWeight: '700', color: '#0F172A', marginBottom: '2px' },
  customerDriver: { fontSize: '11px', color: '#94A3B8' },
  routeText: { fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '2px' },
  timeText: { fontSize: '11px', color: '#94A3B8' },
  statusPill: { fontSize: '11px', fontWeight: '700', padding: '4px 10px', borderRadius: '100px', whiteSpace: 'nowrap' },
  tableFooter: { padding: '14px 16px', borderTop: '1px solid #F3F4F6', textAlign: 'center' },
  viewAllBtn: { background: 'transparent', border: 'none', color: '#1A9E8F', fontSize: '13px', fontWeight: '700', cursor: 'pointer' },
  alertCard: { background: '#fff', borderRadius: '16px', padding: '20px', border: '1px solid #E5E7EB' },
  alertTitle: { fontSize: '15px', fontWeight: '800', color: '#0F172A', marginBottom: '14px' },
  alertItem: { background: '#F8FAFC', borderRadius: '8px', padding: '12px 14px', marginBottom: '8px' },
  alertMsg: { fontSize: '13px', color: '#374151', fontWeight: '600' },
  footer: { background: '#0F172A', padding: '20px 40px' },
  footerInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  footerBrand: { fontSize: '15px', fontWeight: '800', color: '#1A9E8F' },
  footerCopy: { fontSize: '13px', color: '#475569' },
}