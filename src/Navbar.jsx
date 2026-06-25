import { Link } from 'react-router-dom'

function Navbar() {
  const days = [1, 2, 3, 4, 5, 6, 7]

  return (
    <nav style={{
      backgroundColor: '#0d0d0d',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      flexWrap: 'wrap',
      borderBottom: '1px solid #1f1f1f'
    }}>
      <Link to="/" style={{
        color: '#fff',
        fontWeight: '700',
        fontSize: '1.05rem',
        textDecoration: 'none',
        background: 'linear-gradient(90deg, #fff, #fdba74)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        DEZAI Internship
      </Link>
      <div style={{ display: 'flex', gap: '16px', marginLeft: 'auto', flexWrap: 'wrap' }}>
        {days.map(day => (
          <Link
            key={day}
            to={`/day${day}`}
            style={{ color: '#a1a1aa', textDecoration: 'none', fontSize: '0.88rem', transition: 'color 0.2s' }}
            onMouseOver={(e) => e.target.style.color = '#fb923c'}
            onMouseOut={(e) => e.target.style.color = '#a1a1aa'}
          >
            Day {day}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default Navbar