import React, { useState } from 'react';

function App() {
  const [items, setItems] = useState([
    { id: 1, text: "Mastered Git Branching", checked: true },
    { id: 2, text: "Designed Aesthetic UI", checked: false }
  ]);
  const [inputValue, setInputValue] = useState('');

  const toggleTask = (id) => {
    setItems(items.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const deleteTask = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const addTask = () => {
    if (inputValue.trim() !== '') {
      setItems([...items, { id: Date.now(), text: inputValue, checked: false }]);
      setInputValue('');
    }
  };

  // Aesthetic Styles
  const containerStyle = {
    minHeight: '100vh',
    backgroundColor: '#0f172a', // Deep midnight blue
    color: '#f8fafc',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const cardStyle = {
    backgroundColor: '#1e293b',
    padding: '30px',
    borderRadius: '16px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
    width: '100%',
    maxWidth: '400px'
  };

  const inputStyle = {
    padding: '10px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#334155',
    color: 'white',
    width: '70%',
    outline: 'none'
  };

  const buttonStyle = {
    padding: '10px 15px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#38bdf8', // Sky blue
    color: '#0f172a',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginLeft: '10px'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={{ textAlign: 'center', marginBottom: '25px', color: '#38bdf8' }}>Zen Tasks</h1>
        
        <div style={{ display: 'flex', marginBottom: '20px' }}>
          <input 
            style={inputStyle}
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="What's next?"
          />
          <button style={buttonStyle} onClick={addTask}>Add</button>
        </div>

        <ul style={{ listStyle: 'none', padding: 0 }}>
          {items.map(item => (
            <li key={item.id} style={{ 
              display: 'flex', 
              alignItems: 'center', 
              backgroundColor: '#334155', 
              padding: '12px', 
              borderRadius: '10px', 
              marginBottom: '10px' 
            }}>
              <input type="checkbox" checked={item.checked} onChange={() => toggleTask(item.id)} />
              <span style={{ 
                marginLeft: '15px', 
                flexGrow: 1, 
                textDecoration: item.checked ? 'line-through' : 'none',
                opacity: item.checked ? 0.5 : 1
              }}>
                {item.text}
              </span>
              <button onClick={() => deleteTask(item.id)} style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer' }}>✕</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;