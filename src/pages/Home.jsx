import { Link } from 'react-router-dom'

function Home() {
  const days = [
    { day: 1, title: 'Counter App Pro', desc: 'Core components & state with useState', icon: '🔢' },
    { day: 2, title: 'Interactive Task Tracker', desc: 'Props & parent-child data flow', icon: '✅' },
    { day: 3, title: 'Live Weather Dashboard', desc: 'API integration with useEffect', icon: '🌤️' },
    { day: 4, title: 'User Registration Portal', desc: 'Controlled forms & validation', icon: '📝' },
    { day: 5, title: 'Dynamic Product Catalog', desc: 'Lists, keys & search filtering', icon: '🛒' },
    { day: 6, title: 'E-Commerce Cart System', desc: 'Global state with Context API', icon: '🌓' },
    { day: 7, title: 'Agile Kanban Board', desc: 'Full capstone with localStorage', icon: '📋' },
  ]

  return (
    <div style={{ backgroundColor: '#0a0a0a', paddingBottom: '60px', overflow: 'hidden' }}>
      <div style={{
        position: 'relative',
        textAlign: 'center',
        padding: '120px 20px 90px',
        background: 'radial-gradient(circle at 50% 0%, rgba(249,115,22,0.35) 0%, rgba(10,10,10,0) 60%)'
      }}>
        <div style={{
          position: 'absolute',
          top: '-100px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '300px',
          background: 'radial-gradient(circle, rgba(249,115,22,0.5) 0%, rgba(239,68,68,0.2) 50%, transparent 80%)',
          filter: 'blur(60px)',
          zIndex: 0
        }}></div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <span style={{
            display: 'inline-block',
            color: '#fdba74',
            fontSize: '0.8rem',
            fontWeight: '600',
            letterSpacing: '2px',
            textTransform: 'uppercase',
            marginBottom: '20px',
            padding: '6px 16px',
            border: '1px solid rgba(253,186,116,0.3)',
            borderRadius: '20px',
            backgroundColor: 'rgba(249,115,22,0.08)'
          }}>
            DEZAI Engineering Internship
          </span>
          <h1 style={{
            fontSize: '3.4rem',
            fontWeight: '800',
            color: '#fff',
            margin: '0 0 20px',
            lineHeight: '1.1'
          }}>
            7-Day React.js<br />
            <span style={{
              background: 'linear-gradient(90deg, #f97316, #ef4444)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Engineering Journey
            </span>
          </h1>
          <p style={{
            color: '#a1a1aa',
            fontSize: '1.1rem',
            maxWidth: '540px',
            margin: '0 auto 10px',
            lineHeight: '1.6'
          }}>
            From components and state to API integration, forms, global context,
            and a complete capstone application.
          </p>
          <p style={{ color: '#71717a', fontSize: '0.9rem' }}>
            Built with React, Vite & React Router
          </p>
        </div>
      </div>
{/* Project Statistics */}
<div style={{
  maxWidth: '950px',
  margin: '20px auto 40px',
  padding: '0 24px',
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '20px'
}}>
  {[
    { value: '7', label: 'Projects Completed' },
    { value: '7', label: 'Internship Days' },
    { value: '100%', label: 'Progress' },
    { value: 'React', label: 'Technology' }
  ].map((stat, index) => (
    <div key={index} style={{
      background: '#141414',
      border: '1px solid #262626',
      borderRadius: '16px',
      padding: '20px',
      textAlign: 'center'
    }}>
      <h2 style={{
        color: '#f97316',
        margin: 0,
        fontSize: '2rem'
      }}>
        {stat.value}
      </h2>
      <p style={{
        color: '#a1a1aa',
        marginTop: '8px'
      }}>
        {stat.label}
      </p>
    </div>
  ))}
</div>

{/* Development Workflow */}
<div style={{
  maxWidth: '950px',
  margin: '0 auto 50px',
  padding: '0 24px'
}}>
  <div style={{
    background: 'linear-gradient(145deg, #1a1a1a, #141414)',
    border: '1px solid #262626',
    borderRadius: '18px',
    padding: '30px'
  }}>
    <h2 style={{
      color: '#fff',
      marginBottom: '20px'
    }}>
      🚀 Development Workflow
    </h2>

    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(2, 1fr)',
      gap: '15px'
    }}>
      {[
        'GitHub Repository Created',
        'Main Branch Configured',
        'Development Branch Created',
        'Feature Development',
        'Pull Request Workflow',
        'Project Deployment Ready'
      ].map((item, index) => (
        <div key={index} style={{
          color: '#d4d4d8',
          padding: '12px',
          borderRadius: '10px',
          backgroundColor: '#0f0f0f'
        }}>
          ✅ {item}
        </div>
      ))}
    </div>
  </div>
</div>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gridAutoRows: '1fr',
        gap: '20px',
        maxWidth: '950px',
        margin: '40px auto 0',
        padding: '0 24px',
        position: 'relative',
        zIndex: 1
      }}> 
        {days.map(d => (
          <Link key={d.day} to={`/day${d.day}`} style={{ textDecoration: 'none' }}>
            <div
              style={{
                background: 'linear-gradient(145deg, #1a1a1a, #141414)',
                border: '1px solid #262626',
                borderRadius: '18px',
                padding: '28px',
                height: '100%',
                transition: 'all 0.3s ease',
                cursor: 'pointer',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.borderColor = 'rgba(249,115,22,0.5)'
                e.currentTarget.style.transform = 'translateY(-6px)'
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(249,115,22,0.15)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.borderColor = '#262626'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                width: '52px',
                height: '52px',
                borderRadius: '12px',
                background: 'linear-gradient(145deg, rgba(249,115,22,0.15), rgba(239,68,68,0.05))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.6rem',
                marginBottom: '18px'
              }}>
                {d.icon}
              </div>
              <p style={{
                color: '#fb923c',
                fontSize: '0.78rem',
                fontWeight: '700',
                letterSpacing: '1.5px',
                marginBottom: '8px'
              }}>
                DAY {d.day}
              </p>
              <h3 style={{ color: '#fff', margin: '0 0 8px', fontSize: '1.2rem', fontWeight: '700' }}>
                {d.title}
              </h3>
              <p style={{ color: '#a1a1aa', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
                {d.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home