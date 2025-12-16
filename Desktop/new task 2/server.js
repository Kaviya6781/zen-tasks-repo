const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// A simple API route
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello from the Node.js Server!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});


