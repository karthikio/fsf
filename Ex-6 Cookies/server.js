const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const bodyParser = require('body-parser');
const path = require('path');
const User = require('./models/User');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'secret-key',
  resave: false,
  saveUninitialized: true
}));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/authdb')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));

// Routes

// Signup (POST)
app.post('/signup', async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) return res.send('User already exists. Try signing in.');

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = new User({ name, email, password: hashedPassword });
  await newUser.save();

  res.redirect('/signin.html');
});

// Signin (POST)
app.post('/signin', async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.send('User not found.');

  const validPass = await bcrypt.compare(password, user.password);
  if (!validPass) return res.send('Invalid password.');

  req.session.user = user;
  // project has public/sucess.html (note single-c 'sucess')
  res.redirect('/sucess.html');
});

// Root route - redirect to signin page so GET / doesn't show Cannot GET /
app.get('/', (req, res) => {
  res.redirect('/signin.html');
});

// Protected Route Example
app.get('/dashboard', (req, res) => {
  if (!req.session.user) return res.redirect('/signin.html');
  res.send(`Welcome ${req.session.user.name}, you are logged in!`);
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/signin.html');
});

// Start Server
app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
