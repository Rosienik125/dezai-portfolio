import { useState } from 'react'

function TaskItem({ task, onDelete, onComplete }) {
  return (
    <li style={{
      textDecoration: task.completed ? 'line-through' : 'none',
      color: '#e4e4e7',
      backgroundColor: '#1e1e1e',
      borderRadius: '8px',
      padding: '10px 14px',
      marginBottom: '10px',
      listStyle: 'none',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '320px'
    }}>
      <span>{task.text}</span>
      <span>
        <button onClick={() => onComplete(task.id)} style={{ marginRight: '8px' }}>Complete</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </span>
    </li>
  )
}

function Day2() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Learn React Props', completed: false },
    { id: 2, text: 'Build Task Tracker', completed: false },
    { id: 3, text: 'Push to GitHub', completed: false },
  ])

  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id))
  }

  function handleComplete(id) {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px', color: '#fff' }}>
      <h2 style={{ color: '#71717a', fontSize: '0.9rem', marginBottom: '20px' }}>
        DAY 2 — State & Props (Data Flow)
      </h2>
      <h1>Interactive Task Tracker</h1>
      <ul style={{ padding: 0, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onDelete={handleDelete}
            onComplete={handleComplete}
          />
        ))}
      </ul>
    </div>
  )
}

export default Day2