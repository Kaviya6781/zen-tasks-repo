import { useState } from 'react'
import './App.css'

function App() {
  const [goals, setGoals] = useState([]);
  const [input, setInput] = useState('');

  const addGoal = () => {
    if (input.trim()) {
      setGoals([...goals, { id: Date.now(), text: input }]);
      setInput(''); // Clears the input box
    }
  }

  const deleteGoal = (id) => {
    setGoals(goals.filter(goal => goal.id !== id));
  }

  return (
    <div className="App" style={{ padding: '20px', textAlign: 'center' }}>
      <h1>🚀 2025 Goal Tracker</h1>
      <div style={{ marginBottom: '20px' }}>
        <input 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Enter a new goal..." 
          style={{ padding: '10px', width: '250px' }}
        />
        <button onClick={addGoal} style={{ padding: '10px', marginLeft: '10px' }}>Add Goal</button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {goals.map(goal => (
          <li key={goal.id} style={{ margin: '10px 0', borderBottom: '1px solid #ddd', padding: '10px' }}>
            {goal.text}
            <button onClick={() => deleteGoal(goal.id)} style={{ marginLeft: '20px', color: 'red' }}>Delete</button>
          </li>
        ))}
      </ul>
      {goals.length === 0 && <p>No goals set yet! Type one above.</p>}
    </div>
  )
}

export default App