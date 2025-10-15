const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const Student = require('./models/student');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/studentdb')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log(err));


app.post('/api/students', async (req, res) => {
  try {
    const student = new Student(req.body);
    await student.save();
    res.status(201).send(student);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Read All Students
app.get('/api/students', async (req, res) => {
  const students = await Student.find();
  res.send(students);
});

// Update Student
app.put('/api/students/:id', async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.send(student);
  } catch (error) {
    res.status(400).send(error);
  }
});

// Delete Student
app.delete('/api/students/:id', async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.send({ message: 'Student Deleted Successfully' });
  } catch (error) {
    res.status(400).send(error);
  }
});

app.listen(3000, () => console.log('🚀 Server running on http://localhost:3000'));
