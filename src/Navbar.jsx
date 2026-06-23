import { Link } from 'react-router-dom'

function Navbar() {
  const days = [1, 2, 3, 4, 5, 6, 7]

  return (
    <nav style={{
      backgroundColor: '#111',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      gap: '20px',
      flexWrap: 'wrap',
      borderBottom: '1px solid #232323'
    }}>
      <Link to="/" style={{ color: '#fff', fontWeight: '700', fontSize: '1.1rem', textDecoration: 'none' }}>
        DEZAI Internship
      </Link>
      <div style={{ display: 'flex', gap: '14px', marginLeft: 'auto', flexWrap: 'wrap' }}>
        {days.map(day => (
          <Link
            key={day}
            to={`/day${day}`}
            style={{ color: '#a1a1aa', textDecoration: 'none', fontSize: '0.9rem' }}
          >
            Day {day}
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default Navbar