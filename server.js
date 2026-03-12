
const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/forms', (req, res) => {
  res.json([{id:1, name:"Sample Form"}]);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
