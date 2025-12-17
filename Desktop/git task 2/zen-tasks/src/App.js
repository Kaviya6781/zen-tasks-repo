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

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Zen Task List</h1>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{ marginBottom: '10px', fontSize: '18px' }}>
            <input 
              type="checkbox" 
              checked={item.checked} 
              onChange={() => toggleTask(item.id)} 
            />
            <span style={{ textDecoration: item.checked ? 'line-through' : 'none', marginLeft: '10px' }}>
              {item.text}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;