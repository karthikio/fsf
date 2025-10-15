const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

const DATA_FILE = './todos.json';

// Read todos
function readTodos() {
  try {
    const data = fs.readFileSync(DATA_FILE);
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Write todos
function writeTodos(todos) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(todos, null, 2));
}

// API: Get all todos
app.get('/api/todos', (req, res) => {
  res.json(readTodos());
});

// API: Add todo
app.post('/api/todos', (req, res) => {
  const todos = readTodos();
  const newTodo = { id: Date.now(), text: req.body.text, completed: false };
  todos.push(newTodo);
  writeTodos(todos);
  res.json(newTodo);
});

// API: Delete todo
app.delete('/api/todos/:id', (req, res) => {
  const todos = readTodos().filter(t => t.id !== parseInt(req.params.id));
  writeTodos(todos);
  res.json({ message: 'Todo deleted' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
