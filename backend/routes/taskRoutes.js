const express = require('express');
const mongoose = require('mongoose');
const Task = require('../model/task');

const router = express.Router();

// Keep only the fields a user is allowed to change
const pick = (body = {}) => {
  const data = {};
  ['title', 'description', 'dueDate', 'isCompleted'].forEach((key) => {
    if (body[key] !== undefined) data[key] = body[key];
  });
  return data;
};

router.param('id', (req, res, next, id) => {
  if (!mongoose.isValidObjectId(id)) return res.status(400).json({ message: 'Invalid task ID' });
  next();
});

// CREATE
router.post('/', async (req, res) => {
  const task = await Task.create({ ...pick(req.body), user: req.userId });
  res.status(201).json(task);
});

// READ all (optional ?completed=true or false)
router.get('/', async (req, res) => {
  const filter = { user: req.userId };
  if (['true', 'false'].includes(req.query.completed)) filter.isCompleted = req.query.completed === 'true';
  res.json(await Task.find(filter).sort({ dueDate: 1 }));
});

// READ one
router.get('/:id', async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.userId });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json(task);
});

// UPDATE
router.put('/:id', async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.userId });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  task.set(pick(req.body));
  await task.save();
  res.json(task);
});

// DELETE
router.delete('/:id', async (req, res) => {
  const task = await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
  if (!task) return res.status(404).json({ message: 'Task not found' });
  res.json({ message: 'Task deleted' });
});

// Bad input gets a clear 400 message
router.use((err, req, res, next) => {
  if (err.name !== 'ValidationError') return next(err);
  res.status(400).json({ message: 'Please check the title and due date' });
});

module.exports = router;
