import { useState, useEffect } from 'react'

function Card({ card, onDelete, onMove, onEdit }) {
  return (
    <div style={{
      backgroundColor: '#1e1e1e',
      borderRadius: '10px',
      padding: '14px',
      marginBottom: '12px',
      border: '1px solid #2a2a2a'
    }}>
      <input
        value={card.text}
        onChange={(e) => onEdit(card.id, e.target.value)}
        style={{
          width: '100%', border: 'none', background: 'transparent',
          color: '#e4e4e7', fontSize: '0.92rem', marginBottom: '10px',
          outline: 'none', fontFamily: 'inherit'
        }}
      />
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <select
          value={card.status}
          onChange={(e) => onMove(card.id, e.target.value)}
          style={{
            fontSize: '0.75rem', backgroundColor: '#2a2a2a', color: '#a1a1aa',
            border: 'none', borderRadius: '6px', padding: '4px 6px', cursor: 'pointer'
          }}
        >
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="review">Review</option>
          <option value="done">Done</option>
        </select>
        <button
          onClick={() => onDelete(card.id)}
          style={{ background: 'transparent', border: 'none', color: '#71717a', cursor: 'pointer' }}
        >
          ✕
        </button>
      </div>
    </div>
  )
}

function Column({ title, status, color, cards, onDelete, onMove, onEdit }) {
  const columnCards = cards.filter(card => card.status === status)

  return (
    <div style={{
      backgroundColor: '#161616', borderRadius: '14px', padding: '16px',
      width: '260px', minHeight: '400px', border: '1px solid #232323'
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px',
        paddingBottom: '12px', borderBottom: '1px solid #232323'
      }}>
        <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: color }}></span>
        <h3 style={{ color: '#e4e4e7', margin: 0, fontSize: '0.95rem', fontWeight: '600' }}>{title}</h3>
        <span style={{
          marginLeft: 'auto', color: '#71717a', fontSize: '0.8rem',
          backgroundColor: '#232323', borderRadius: '10px', padding: '2px 8px'
        }}>
          {columnCards.length}
        </span>
      </div>
      {columnCards.map(card => (
        <Card key={card.id} card={card} onDelete={onDelete} onMove={onMove} onEdit={onEdit} />
      ))}
      {columnCards.length === 0 && (
        <p style={{ color: '#52525b', fontSize: '0.85rem', textAlign: 'center', marginTop: '30px' }}>
          No tasks here
        </p>
      )}
    </div>
  )
}

function Day7() {
  const [cards, setCards] = useState(() => {
    const saved = localStorage.getItem('kanban-cards')
    return saved ? JSON.parse(saved) : [
      { id: 1, text: 'Design login page', status: 'todo' },
      { id: 2, text: 'Build API endpoints', status: 'inprogress' },
      { id: 3, text: 'Review pull request', status: 'review' },
      { id: 4, text: 'Setup project repo', status: 'done' },
    ]
  })

  const [newTaskText, setNewTaskText] = useState('')

  useEffect(() => {
    localStorage.setItem('kanban-cards', JSON.stringify(cards))
  }, [cards])

  function handleAddCard() {
    if (newTaskText.trim() === '') return
    setCards([...cards, { id: Date.now(), text: newTaskText, status: 'todo' }])
    setNewTaskText('')
  }

  function handleDelete(id) {
    setCards(cards.filter(card => card.id !== id))
  }

  function handleMove(id, newStatus) {
    setCards(cards.map(card => card.id === id ? { ...card, status: newStatus } : card))
  }

  function handleEdit(id, newText) {
    setCards(cards.map(card => card.id === id ? { ...card, text: newText } : card))
  }

  return (
    <div style={{ padding: '40px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h2 style={{ color: '#71717a', fontSize: '0.9rem', marginBottom: '8px' }}>
          DAY 7 — Final Capstone Project
        </h2>
        <h1 style={{ color: '#fafafa', fontSize: '2.2rem', margin: '0 0 8px' }}>Agile Kanban Board</h1>
        <p style={{ color: '#71717a', marginBottom: '24px' }}>Track tasks across your workflow</p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px' }}>
          <input
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddCard()}
            placeholder="Add a new task..."
            style={{
              padding: '10px 16px', width: '260px', borderRadius: '8px',
              border: '1px solid #2a2a2a', backgroundColor: '#161616', color: '#e4e4e7', outline: 'none'
            }}
          />
          <button
            onClick={handleAddCard}
            style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: '#6366f1', color: '#fff', fontWeight: '600', cursor: 'pointer' }}
          >
            + Add Task
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
        <Column title="To Do" status="todo" color="#71717a" cards={cards} onDelete={handleDelete} onMove={handleMove} onEdit={handleEdit} />
        <Column title="In Progress" status="inprogress" color="#3b82f6" cards={cards} onDelete={handleDelete} onMove={handleMove} onEdit={handleEdit} />
        <Column title="Review" status="review" color="#f59e0b" cards={cards} onDelete={handleDelete} onMove={handleMove} onEdit={handleEdit} />
        <Column title="Done" status="done" color="#22c55e" cards={cards} onDelete={handleDelete} onMove={handleMove} onEdit={handleEdit} />
      </div>
    </div>
  )
}

export default Day7