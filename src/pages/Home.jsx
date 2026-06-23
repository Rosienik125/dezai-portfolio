function Home() {
  return (
    <div style={{
      textAlign: 'center',
      padding: '80px 20px',
      color: '#fff'
    }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>
        DEZAI React.js Internship
      </h1>
      <p style={{ color: '#a1a1aa', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto' }}>
        A 7-day journey through React fundamentals — from components and state
        to API integration, forms, Context, and a full Kanban board.
      </p>
      <p style={{ color: '#71717a', marginTop: '30px' }}>
        Use the navigation above to explore each day's project.
      </p>
      <p style={{ color: '#52525b', marginTop: '10px', fontSize: '0.85rem' }}>
  Built with React, Vite, and React Router.
 </p> 
    </div>
  )
}

export default Home