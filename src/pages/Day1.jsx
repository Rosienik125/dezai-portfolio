import { useState } from 'react'

function Day1() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>
      <h2 style={{ color: '#71717a', fontSize: '0.9rem', marginBottom: '20px' }}>
        DAY 1 — Core Concepts & Environment Setup
      </h2>
      <h1>Counter App Pro</h1>
      <h2 style={{ fontSize: '2.5rem' }}>{count}</h2>
      <button
        onClick={() => setCount(count - 1)}
        style={{ padding: '10px 20px', margin: '0 8px', borderRadius: '8px', border: 'none', cursor: 'pointer' }}
      >
        -
      </button>
      <button
        onClick={() => setCount(count + 1)}
        style={{ padding: '10px 20px', margin: '0 8px', borderRadius: '8px', border: 'none', cursor: 'pointer', backgroundColor: '#6366f1', color: '#fff' }}
      >
        +
      </button>
    </div>
  )
}

export default Day1