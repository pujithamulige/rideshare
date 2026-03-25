import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getAllRoutes } from '../services/RouteService'

export default function RoutesPage() {
  const [routes, setRoutes] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getAllRoutes().then(res => {
      setRoutes(res.data)
      setLoading(false)
    })
  }, [])

  const filtered = routes.filter(r =>
    r.startPoint.toLowerCase().includes(search.toLowerCase()) ||
    r.endPoint.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div style={s.page}>

      {/* NAVBAR */}
      <nav style={s.nav}>
        <div style={s.navBrand} onClick={() => navigate('/dashboard')}>
          <div style={s.logo}>R</div>
          <span style={s.brand}>RideShare</span>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={s.btnGhost} onClick={() => navigate('/dashboard')}>
            ← Dashboard
          </button>
          <button style={s.btnPrimary} onClick={() => navigate('/booking')}>
            📅 Book Ride
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section style={s.hero}>
        <div>
          <div style={s.heroChip}>🗺️ Explore Routes</div>
          <h1 style={s.heroHeading}>
            Available <span style={s.accent}>Routes</span>
          </h1>
          <p style={s.heroSub}>
            Find and book rides across all available routes.
          </p>
        </div>

        <div style={s.heroStats}>
          <div style={s.statCard}>
            <div style={s.statVal}>{routes.length}</div>
            <div style={s.statLbl}>Total Routes</div>
          </div>
        </div>
      </section>

      {/* MAIN */}
      <section style={s.main}>

        {/* SEARCH */}
        <div style={s.toolbar}>
          <input
            style={s.search}
            placeholder="🔍 Search routes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <span style={s.count}>{filtered.length} results</span>
        </div>

        {/* CONTENT */}
        {loading ? (
          <div style={s.loading}>Loading routes...</div>
        ) : filtered.length === 0 ? (
          <div style={s.empty}>No routes found</div>
        ) : (
          <div style={s.grid}>
            {filtered.map((route, i) => {
              const colorList = ['#1A9E8F', '#2563EB', '#7C3AED']
              const color = colorList[i % colorList.length]

              return (
                <div key={route.routeId}
                  style={{ ...s.card, borderTop: `4px solid ${color}` }}>

                  <div style={s.cardTop}>
                    <span style={s.routeId}>Route #{route.routeId}</span>
                    <span style={s.dist}>{route.distance} km</span>
                  </div>

                  <div style={s.routeBox}>
                    <div style={s.point}>
                      <div style={{ ...s.dot, background: color }} />
                      <span>{route.startPoint}</span>
                    </div>

                    <div style={s.line}></div>

                    <div style={s.point}>
                      <div style={{ ...s.dot, background: color, opacity: 0.6 }} />
                      <span>{route.endPoint}</span>
                    </div>
                  </div>

                  <div style={s.footer}>
                    <span>⏱ {Math.round(route.distance * 2.5)} mins</span>
                    <button style={s.btnPrimarySmall}
                      onClick={() => navigate('/booking')}>
                      Book →
                    </button>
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

  btnGhost: { border: '1px solid #334155', background: 'transparent', color: '#94A3B8', padding: '8px 14px', borderRadius: '8px' },
  btnPrimary: { background: '#1A9E8F', color: '#fff', border: 'none', padding: '10px 18px', borderRadius: '10px' },

  hero: { background: '#0F172A', color: '#fff', padding: '40px', display: 'flex', justifyContent: 'space-between' },
  heroChip: { background: '#1A9E8F20', padding: '6px 14px', borderRadius: '20px' },
  heroHeading: { fontSize: '36px', fontWeight: '900' },
  accent: { color: '#1A9E8F' },
  heroSub: { color: '#94A3B8' },

  heroStats: { display: 'flex', gap: '10px' },
  statCard: { background: '#ffffff10', padding: '16px', borderRadius: '12px' },
  statVal: { fontSize: '24px', fontWeight: '800' },
  statLbl: { fontSize: '12px', color: '#94A3B8' },

  main: { padding: '30px 40px' },

  toolbar: { display: 'flex', justifyContent: 'space-between', marginBottom: '20px' },
  search: { padding: '10px', borderRadius: '8px', border: '1px solid #E5E7EB', width: '300px' },
  count: { color: '#94A3B8' },

  loading: { textAlign: 'center', padding: '40px' },
  empty: { textAlign: 'center', padding: '40px' },

  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))', gap: '16px' },

  card: { background: '#fff', padding: '20px', borderRadius: '16px', border: '1px solid #E5E7EB' },

  cardTop: { display: 'flex', justifyContent: 'space-between', marginBottom: '16px' },
  routeId: { fontSize: '12px', color: '#94A3B8' },
  dist: { fontWeight: '700' },

  routeBox: { marginBottom: '16px' },
  point: { display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' },
  dot: { width: '10px', height: '10px', borderRadius: '50%' },
  line: { height: '20px', borderLeft: '2px dashed #CBD5E1', marginLeft: '5px' },

  footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  btnPrimarySmall: { background: '#1A9E8F', color: '#fff', border: 'none', padding: '6px 12px', borderRadius: '8px' }
}