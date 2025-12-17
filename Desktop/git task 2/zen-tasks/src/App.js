import React, { useState } from 'react';

function App() {
  const [items, setItems] = useState([
    { id: 1, text: "Finish Git setup", checked: false },
    { id: 2, text: "Build React app", checked: true }
  ]);

  const toggleTask = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  // --- NEW DELETE FUNCTION ---
  const deleteTask = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Zen Task List</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{ marginBottom: '10px', fontSize: '18px', display: 'flex', alignItems: 'center' }}>
            <input 
              type="checkbox" 
              checked={item.checked} 
              onChange={() => toggleTask(item.id)} 
            />
            <span style={{ 
              textDecoration: item.checked ? 'line-through' : 'none', 
              marginLeft: '10px',
              flexGrow: 1 
            }}>
              {item.text}
            </span>
            {/* NEW DELETE BUTTON */}
            <button 
              onClick={() => deleteTask(item.id)}
              style={{ marginLeft: '10px', color: 'red', cursor: 'pointer' }}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;