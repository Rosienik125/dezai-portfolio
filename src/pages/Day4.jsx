import { useState } from 'react'

function Day4() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    alert(`Registered!\nName: ${formData.name}\nEmail: ${formData.email}`)
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>
      <h2 style={{ color: '#71717a', fontSize: '0.9rem', marginBottom: '20px' }}>
        DAY 4 — Forms and Controlled Components
      </h2>
      <h1>User Registration Portal</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'inline-block',
          textAlign: 'left',
          backgroundColor: '#161616',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #232323',
          marginTop: '20px'
        }}
      >
        <div style={{ marginBottom: '12px' }}>
          <label>Name: </label><br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #2a2a2a', backgroundColor: '#0a0a0a', color: '#fff', width: '220px' }}
          />
        </div>
        <div style={{ marginBottom: '12px' }}>
          <label>Email: </label><br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #2a2a2a', backgroundColor: '#0a0a0a', color: '#fff', width: '220px' }}
          />
        </div>
        <div style={{ marginBottom: '16px' }}>
          <label>Password: </label><br />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{ padding: '8px', borderRadius: '6px', border: '1px solid #2a2a2a', backgroundColor: '#0a0a0a', color: '#fff', width: '220px' }}
          />
        </div>
        <button
          type="submit"
          style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#6366f1', color: '#fff', cursor: 'pointer', width: '100%' }}
        >
          Register
        </button>
      </form>
    </div>
  )
}

export default Day4