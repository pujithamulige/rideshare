import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const user = localStorage.getItem('user') || 'Traveler'
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const greeting = () => {
    const h = time.getHours()
    if (h < 12) return 'Good Morning'
    if (h < 17) return 'Good Afternoon'
    return 'Good Evening'
  }
  const greetingIcon = () => {
    const h = time.getHours()
    if (h < 12) return '🌤'
    if (h < 17) return '☀️'
    return '🌙'
  }

  const quickActions = [
    { icon: '🚗', label: 'Book a Ride', sub: 'Find routes near you', path: '/booking', accent: '#1A9E8F' },
    { icon: '📋', label: 'My Bookings', sub: 'View your trips', path: '/my-bookings', accent: '#2563EB' },
    { icon: '🛣️', label: 'Explore Routes', sub: 'All available routes', path: '/routes', accent: '#7C3AED' },
    { icon: '📝', label: 'Complaints', sub: 'Report an issue', path: '/complaint', accent: '#DC2626' },
  ]

  const stats = [
    { label: 'Total Rides', val: '24', icon: '🚗', change: '+3 this month', up: true },
    { label: 'This Month', val: '6', icon: '📅', change: '+2 vs last', up: true },
    { label: 'CO₂ Saved', val: '18kg', icon: '🌿', change: 'Eco warrior!', up: true },
    { label: 'Amount Saved', val: '₹2,400', icon: '💰', change: 'vs solo travel', up: true },
  ]

  const recentActivity = [
    { icon: '✅', text: 'Booking confirmed — HSR Layout → Whitefield', time: '2 hrs ago', status: 'confirmed', color: '#1A9E8F' },
    { icon: '🚗', text: 'Ride completed — Koramangala → Electronic City', time: 'Yesterday', status: 'completed', color: '#2563EB' },
    { icon: '📝', text: 'Complaint #45 resolved by support team', time: '2 days ago', status: 'resolved', color: '#7C3AED' },
    { icon: '⭐', text: 'You rated your last ride 5 stars', time: '3 days ago', status: 'rated', color: '#F59E0B' },
  ]

  const upcomingRides = [
    { from: 'HSR Layout', to: 'Whitefield', date: 'Tomorrow, 9:00 AM', driver: 'Ravi Kumar', seats: 2, status: 'Confirmed' },
    { from: 'Koramangala', to: 'Marathahalli', date: 'Wed, 8:30 AM', driver: 'Priya S.', seats: 1, status: 'Pending' },
  ]

  return (
    <div style={s.page}>
      {/* NAV */}
      <nav style={s.nav}>
        <div style={s.navBrand}>
          <div style={s.navLogoMark}>R</div>
          <span style={s.navBrandName}>RideShare</span>
        </div>
        <div style={s.navLinks}>
          {[['Dashboard', '/'], ['Book Ride', '/booking'], ['Routes', '/routes'], ['Bookings', '/my-bookings']].map(([lnk, path], i) => (
            <span key={i} style={{ ...s.navLink, ...(i === 0 ? s.navLinkActive : {}) }}
              onClick={() => navigate(path)}>{lnk}</span>
          ))}
        </div>
        <div style={s.navActions}>
          <button style={s.btnGhost} onClick={() => navigate('/admin/dashboard')}>Admin Panel</button>
          <div style={s.avatar}>{user?.[0]?.toUpperCase()}</div>
          <button style={s.btnLogout} onClick={() => { localStorage.clear(); navigate('/login') }}>Sign Out</button>
        </div>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div style={s.heroBlobLeft} />
        <div style={s.heroBlobRight} />
        <div style={s.heroInner}>
          <div style={s.heroLeft}>
            <div style={s.heroChip}><span>{greetingIcon()}</span><span>{greeting()}, {user?.split('@')[0]}</span></div>
            <h1 style={s.heroHeading}>Ready for your<br /><span style={s.heroAccent}>next ride?</span></h1>
            <p style={s.heroSub}>Your corporate carpool awaits. Book in seconds, ride comfortably, save the planet — one shared trip at a time.</p>
            <div style={s.heroCtas}>
              <button style={s.btnPrimary} onClick={() => navigate('/booking')}>Book a Ride →</button>
              <button style={s.btnOutline} onClick={() => navigate('/routes')}>View Routes</button>
            </div>
            <div style={s.heroStats}>
              {[['1,200+', 'Happy Riders'], ['48', 'Active Routes'], ['99%', 'On-time Rate']].map(([num, lbl], i) => (
                <React.Fragment key={i}>
                  {i > 0 && <div style={s.heroStatDivider} />}
                  <div style={s.heroStatItem}><span style={s.heroStatNum}>{num}</span><span style={s.heroStatLbl}>{lbl}</span></div>
                </React.Fragment>
              ))}
            </div>
          </div>
          <div style={s.heroRight}>
            <div style={s.heroCard}>
              <div style={s.heroCardHeader}>
                <span style={s.heroCardDot} /><span style={s.heroCardTitle}>Live Tracking</span>
                <span style={s.heroBadge}>Active</span>
              </div>
              <div style={s.heroMap}>
                <div style={s.mapRoute} />
                <div style={{ ...s.mapPoint, top: '28%', left: '18%', background: '#1A9E8F' }}>A</div>
                <div style={{ ...s.mapPoint, bottom: '28%', right: '18%', background: '#2563EB' }}>B</div>
                <div style={s.mapCar}>🚗</div>
              </div>
              <div style={s.heroCardFooter}>
                <div><div style={s.heroCardRoute}>HSR Layout → Whitefield</div><div style={s.heroCardEta}>ETA: 22 mins</div></div>
                <div style={s.heroCardPrice}>₹120</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section style={s.statsSection}>
        <div style={s.statsGrid}>
          {stats.map((st, i) => (
            <div key={i} style={s.statCard}>
              <div style={s.statTop}><span style={s.statIcon}>{st.icon}</span><span style={{ ...s.statChange, color: '#1A9E8F' }}>↑ {st.change}</span></div>
              <div style={s.statVal}>{st.val}</div>
              <div style={s.statLabel}>{st.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* MAIN */}
      <section style={s.mainSection}>
        <div style={s.mainGrid}>
          <div style={s.leftCol}>
            <div style={s.card}>
              <h3 style={s.cardTitle}>Quick Actions</h3>
              <div style={s.actionsGrid}>
                {quickActions.map((a, i) => (
                  <div key={i} style={s.actionTile} onClick={() => navigate(a.path)}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = a.accent; e.currentTarget.style.transform = 'translateY(-3px)' }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = '#E5E7EB'; e.currentTarget.style.transform = 'translateY(0)' }}>
                    <div style={{ ...s.actionIcon, background: a.accent + '18', color: a.accent }}>{a.icon}</div>
                    <div style={s.actionLabel}>{a.label}</div>
                    <div style={s.actionSub}>{a.sub}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={s.card}>
              <div style={s.cardTitleRow}><h3 style={s.cardTitle}>Recent Activity</h3><span style={s.viewAll}>View All →</span></div>
              {recentActivity.map((a, i) => (
                <div key={i} style={{ ...s.activityRow, borderBottom: i < 3 ? '1px solid #F3F4F6' : 'none' }}>
                  <div style={{ ...s.activityIconWrap, background: a.color + '15', color: a.color }}>{a.icon}</div>
                  <div style={s.activityBody}>
                    <div style={s.activityText}>{a.text}</div>
                    <div style={s.activityTime}>{a.time}</div>
                  </div>
                  <span style={{ ...s.statusPill, background: a.color + '15', color: a.color }}>{a.status}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={s.rightCol}>
            <div style={s.card}>
              <h3 style={s.cardTitle}>Upcoming Rides</h3>
              {upcomingRides.map((r, i) => (
                <div key={i} style={{ ...s.upcomingCard, marginBottom: i < upcomingRides.length - 1 ? '12px' : '0' }}>
                  <div style={s.upcomingRoute}>
                    <div style={s.upcomingPoint}><span style={s.dotGreen} />{r.from}</div>
                    <div style={s.upcomingLine} />
                    <div style={s.upcomingPoint}><span style={s.dotBlue} />{r.to}</div>
                  </div>
                  <div style={s.upcomingMeta}>
                    <div style={s.upcomingDetail}>📅 {r.date}</div>
                    <div style={s.upcomingDetail}>👤 {r.driver}</div>
                    <div style={s.upcomingDetail}>💺 {r.seats} seat{r.seats > 1 ? 's' : ''}</div>
                    <span style={{ ...s.statusPill, background: r.status === 'Confirmed' ? '#1A9E8F18' : '#F59E0B18', color: r.status === 'Confirmed' ? '#1A9E8F' : '#F59E0B' }}>{r.status}</span>
                  </div>
                </div>
              ))}
              <button style={s.btnPrimaryFull} onClick={() => navigate('/booking')}>+ Book New Ride</button>
            </div>
            <div style={s.profileCard}>
              <div style={s.profileAvatar}>{user?.[0]?.toUpperCase()}</div>
              <div style={s.profileName}>{user?.split('@')[0]}</div>
              <div style={s.profileEmail}>{user}</div>
              <div style={s.profileBadge}>⭐ Frequent Rider</div>
              <div style={s.profileStats}>
                {[['24', 'Rides'], ['4.9', 'Rating'], ['18', 'kg CO₂']].map(([num, lbl], i) => (
                  <React.Fragment key={i}>
                    {i > 0 && <div style={s.profileStatDivider} />}
                    <div style={s.profileStat}><span style={s.profileStatNum}>{num}</span><span style={s.profileStatLbl}>{lbl}</span></div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer style={s.footer}>
        <div style={s.footerInner}>
          <span style={s.footerBrand}>⚡ RideShare</span>
          <span style={s.footerCopy}>© 2025 RideShare. All rights reserved.</span>
          <div style={s.footerLinks}><span style={{cursor:'pointer'}}>Privacy</span><span style={{cursor:'pointer'}}>Terms</span><span style={{cursor:'pointer'}}>Support</span></div>
        </div>
      </footer>
    </div>
  )
}

const s = {
  page: { minHeight: '100vh', background: '#F8FAFC', fontFamily: "'Plus Jakarta Sans','Segoe UI',sans-serif", color: '#0F172A' },
  nav: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', height: '68px', background: '#fff', borderBottom: '1px solid #E5E7EB', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 3px rgba(0,0,0,0.06)' },
  navBrand: { display: 'flex', alignItems: 'center', gap: '10px' },
  navLogoMark: { width: '34px', height: '34px', borderRadius: '10px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '900', fontSize: '16px' },
  navBrandName: { fontSize: '18px', fontWeight: '800', color: '#0F172A', letterSpacing: '-0.3px' },
  navLinks: { display: 'flex', gap: '4px' },
  navLink: { padding: '6px 14px', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#64748B', cursor: 'pointer' },
  navLinkActive: { background: '#1A9E8F12', color: '#1A9E8F' },
  navActions: { display: 'flex', alignItems: 'center', gap: '10px' },
  btnGhost: { padding: '7px 14px', borderRadius: '8px', border: '1px solid #E5E7EB', background: 'transparent', color: '#374151', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  avatar: { width: '34px', height: '34px', borderRadius: '50%', background: 'linear-gradient(135deg,#1A9E8F,#2563EB)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: '800', fontSize: '14px', cursor: 'pointer' },
  btnLogout: { padding: '7px 14px', borderRadius: '8px', border: '1px solid #FEE2E2', background: '#FEF2F2', color: '#DC2626', fontSize: '13px', fontWeight: '600', cursor: 'pointer' },
  hero: { position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg,#F0FDFB 0%,#EFF6FF 50%,#F8FAFC 100%)', borderBottom: '1px solid #E5E7EB', padding: '60px 40px 70px' },
  heroBlobLeft: { position: 'absolute', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle,#1A9E8F22 0%,transparent 70%)', top: '-100px', left: '-100px', pointerEvents: 'none' },
  heroBlobRight: { position: 'absolute', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle,#2563EB15 0%,transparent 70%)', bottom: '-50px', right: '300px', pointerEvents: 'none' },
  heroInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', gap: '60px' },
  heroLeft: { flex: 1 },
  heroChip: { display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#fff', border: '1px solid #E5E7EB', borderRadius: '100px', padding: '6px 16px', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  heroHeading: { fontSize: '52px', fontWeight: '900', lineHeight: 1.1, color: '#0F172A', marginBottom: '16px', letterSpacing: '-1px' },
  heroAccent: { color: '#1A9E8F' },
  heroSub: { fontSize: '17px', color: '#64748B', lineHeight: 1.7, marginBottom: '32px', maxWidth: '460px' },
  heroCtas: { display: 'flex', gap: '12px', marginBottom: '40px' },
  btnPrimary: { padding: '14px 28px', borderRadius: '12px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', color: '#fff', border: 'none', fontSize: '15px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 16px #1A9E8F40' },
  btnOutline: { padding: '14px 28px', borderRadius: '12px', border: '2px solid #1A9E8F', background: 'transparent', color: '#1A9E8F', fontSize: '15px', fontWeight: '700', cursor: 'pointer' },
  heroStats: { display: 'flex', alignItems: 'center', gap: '24px' },
  heroStatItem: { display: 'flex', flexDirection: 'column' },
  heroStatNum: { fontSize: '22px', fontWeight: '800', color: '#0F172A' },
  heroStatLbl: { fontSize: '12px', color: '#94A3B8', fontWeight: '600' },
  heroStatDivider: { width: '1px', height: '32px', background: '#E5E7EB' },
  heroRight: { flex: '0 0 320px' },
  heroCard: { background: '#fff', borderRadius: '20px', padding: '20px', boxShadow: '0 20px 60px rgba(0,0,0,0.12)', border: '1px solid #E5E7EB' },
  heroCardHeader: { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' },
  heroCardDot: { width: '8px', height: '8px', borderRadius: '50%', background: '#1A9E8F' },
  heroCardTitle: { fontSize: '13px', fontWeight: '700', color: '#374151', flex: 1 },
  heroBadge: { background: '#DCFDF7', color: '#1A9E8F', fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '100px' },
  heroMap: { background: 'linear-gradient(135deg,#EFF6FF,#F0FDFB)', borderRadius: '14px', height: '150px', position: 'relative', marginBottom: '16px', overflow: 'hidden' },
  mapRoute: { position: 'absolute', top: '50%', left: '22%', right: '22%', height: '2px', background: 'linear-gradient(90deg,#1A9E8F,#2563EB)', borderRadius: '2px' },
  mapPoint: { position: 'absolute', width: '26px', height: '26px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '11px', fontWeight: '800', boxShadow: '0 4px 12px rgba(0,0,0,0.2)', transform: 'translate(-50%,-50%)' },
  mapCar: { position: 'absolute', top: '42%', left: '50%', transform: 'translate(-50%,-50%)', fontSize: '20px' },
  heroCardFooter: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  heroCardRoute: { fontSize: '13px', fontWeight: '700', color: '#0F172A' },
  heroCardEta: { fontSize: '12px', color: '#1A9E8F', fontWeight: '600' },
  heroCardPrice: { fontSize: '22px', fontWeight: '900', color: '#0F172A' },
  statsSection: { padding: '32px 40px' },
  statsGrid: { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '16px' },
  statCard: { background: '#fff', borderRadius: '16px', padding: '22px 24px', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  statTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' },
  statIcon: { fontSize: '24px' },
  statChange: { fontSize: '11px', fontWeight: '700' },
  statVal: { fontSize: '30px', fontWeight: '900', color: '#0F172A', marginBottom: '4px', letterSpacing: '-0.5px' },
  statLabel: { fontSize: '13px', color: '#94A3B8', fontWeight: '600' },
  mainSection: { padding: '0 40px 40px' },
  mainGrid: { maxWidth: '1200px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 360px', gap: '20px' },
  leftCol: { display: 'flex', flexDirection: 'column', gap: '20px' },
  rightCol: { display: 'flex', flexDirection: 'column', gap: '20px' },
  card: { background: '#fff', borderRadius: '18px', padding: '24px', border: '1px solid #E5E7EB', boxShadow: '0 1px 4px rgba(0,0,0,0.04)' },
  cardTitle: { fontSize: '16px', fontWeight: '800', color: '#0F172A', marginBottom: '18px', margin: '0 0 18px 0' },
  cardTitleRow: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' },
  viewAll: { fontSize: '13px', color: '#1A9E8F', fontWeight: '700', cursor: 'pointer' },
  actionsGrid: { display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '12px' },
  actionTile: { border: '1.5px solid #E5E7EB', borderRadius: '14px', padding: '18px', cursor: 'pointer', transition: 'all 0.2s', background: '#FAFAFA' },
  actionIcon: { width: '42px', height: '42px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', marginBottom: '12px' },
  actionLabel: { fontSize: '14px', fontWeight: '700', color: '#0F172A', marginBottom: '4px' },
  actionSub: { fontSize: '12px', color: '#94A3B8' },
  activityRow: { display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 0' },
  activityIconWrap: { width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', flexShrink: 0 },
  activityBody: { flex: 1 },
  activityText: { fontSize: '13px', fontWeight: '600', color: '#1E293B', marginBottom: '2px' },
  activityTime: { fontSize: '11px', color: '#94A3B8' },
  statusPill: { fontSize: '11px', fontWeight: '700', padding: '4px 10px', borderRadius: '100px', whiteSpace: 'nowrap', textTransform: 'capitalize' },
  upcomingCard: { background: '#F8FAFC', borderRadius: '14px', padding: '16px', border: '1px solid #E5E7EB' },
  upcomingRoute: { marginBottom: '12px' },
  upcomingPoint: { display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', color: '#1E293B', marginBottom: '4px' },
  upcomingLine: { width: '2px', height: '14px', background: '#E5E7EB', marginLeft: '7px', marginBottom: '4px' },
  dotGreen: { width: '14px', height: '14px', borderRadius: '50%', background: '#1A9E8F', display: 'inline-block', flexShrink: 0 },
  dotBlue: { width: '14px', height: '14px', borderRadius: '50%', background: '#2563EB', display: 'inline-block', flexShrink: 0 },
  upcomingMeta: { display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' },
  upcomingDetail: { fontSize: '12px', color: '#64748B', fontWeight: '500' },
  btnPrimaryFull: { width: '100%', marginTop: '16px', padding: '12px', borderRadius: '12px', background: 'linear-gradient(135deg,#1A9E8F,#0D7A6E)', color: '#fff', border: 'none', fontSize: '14px', fontWeight: '700', cursor: 'pointer' },
  profileCard: { background: 'linear-gradient(135deg,#0F172A,#1E293B)', borderRadius: '18px', padding: '28px 24px', textAlign: 'center', color: '#fff', border: '1px solid #334155' },
  profileAvatar: { width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg,#1A9E8F,#2563EB)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '28px', fontWeight: '900', margin: '0 auto 12px', color: '#fff' },
  profileName: { fontSize: '18px', fontWeight: '800', marginBottom: '4px' },
  profileEmail: { fontSize: '12px', color: '#94A3B8', marginBottom: '12px' },
  profileBadge: { display: 'inline-block', background: '#1A9E8F20', color: '#5EEAD4', fontSize: '12px', fontWeight: '700', padding: '5px 14px', borderRadius: '100px', marginBottom: '20px', border: '1px solid #1A9E8F40' },
  profileStats: { display: 'flex', justifyContent: 'center', gap: '20px' },
  profileStat: { display: 'flex', flexDirection: 'column', alignItems: 'center' },
  profileStatNum: { fontSize: '20px', fontWeight: '900' },
  profileStatLbl: { fontSize: '11px', color: '#94A3B8', fontWeight: '600' },
  profileStatDivider: { width: '1px', background: '#334155' },
  footer: { background: '#fff', borderTop: '1px solid #E5E7EB', padding: '20px 40px' },
  footerInner: { maxWidth: '1200px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  footerBrand: { fontSize: '16px', fontWeight: '800', color: '#1A9E8F' },
  footerCopy: { fontSize: '13px', color: '#94A3B8' },
  footerLinks: { display: 'flex', gap: '20px', fontSize: '13px', color: '#64748B' },
}