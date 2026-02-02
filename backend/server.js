const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const ActionItem = require('./models/ActionItem');

const app = express();

app.use(cors());
app.use(express.json());

// Connect DB
mongoose.connect('mongodb://localhost:27017/apogee_task')
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.log(err));

// API Routes
app.get('/api/items', async (req, res) => {
  // Sort by newest first
  const items = await ActionItem.find().sort({ createdAt: -1 });
  res.json(items);
});

app.post('/api/items', async (req, res) => {
  try {
    const newItem = new ActionItem(req.body);
    const savedItem = await newItem.save();
    res.json(savedItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/items/:id/toggle', async (req, res) => {
  const item = await ActionItem.findById(req.params.id);
  item.isCompleted = !item.isCompleted;
  await item.save();
  res.json(item);
});

app.delete('/api/items/:id', async (req, res) => {
    await ActionItem.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));