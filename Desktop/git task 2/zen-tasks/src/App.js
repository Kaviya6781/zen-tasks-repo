import React, { useState } from 'react';

function App() {
  const [items, setItems] = useState([
    { id: 1, text: "Finish Git setup", checked: false }
  ]);
  const [inputValue, setInputValue] = useState(''); // State for the input box

  const toggleTask = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const deleteTask = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // --- NEW ADD FUNCTION ---
  const addTask = () => {
    if (inputValue.trim() !== '') {
      const newItem = {
        id: Date.now(), // Unique ID based on time
        text: inputValue,
        checked: false
      };
      setItems([...items, newItem]);
      setInputValue(''); // Clear input after adding
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>Zen Task List</h1>
      
      {/* INPUT SECTION */}
      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Type a new task..."
          style={{ padding: '8px', fontSize: '16px' }}
        />
        <button onClick={addTask} style={{ padding: '8px 15px', marginLeft: '10px', cursor: 'pointer' }}>
          Add Task
        </button>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{ marginBottom: '10px', fontSize: '18px', display: 'flex', alignItems: 'center' }}>
            <input type="checkbox" checked={item.checked} onChange={() => toggleTask(item.id)} />
            <span style={{ textDecoration: item.checked ? 'line-through' : 'none', marginLeft: '10px', flexGrow: 1 }}>
              {item.text}
            </span>
            <button onClick={() => deleteTask(item.id)} style={{ color: 'red', cursor: 'pointer' }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;