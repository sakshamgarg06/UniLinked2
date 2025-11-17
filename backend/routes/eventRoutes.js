const express = require('express');
const Event = require('../models/Event');
const router = express.Router();

// Create
router.post('/', async (req, res) => {
  try {
    const { title, description, dateTime, venue, organizer, type, department, imageUrl } = req.body;
    const doc = await Event.create({ title, description, dateTime, venue, organizer, type, department, imageUrl });
    res.status(201).json(doc);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// List with filters/search
router.get('/', async (req, res) => {
  try {
    const { type, department, q } = req.query;
    const filter = {};
    if (type) filter.type = type;
    if (department) filter.department = department;
    if (q) filter.title = { $regex: q, $options: 'i' };
    const items = await Event.find(filter).sort({ dateTime: 1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Increment likes
router.post('/:id/like', async (req, res) => {
  try {
    const upd = await Event.findByIdAndUpdate(req.params.id, { $inc: { likes: 1 } }, { new: true });
    res.json(upd);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Register
router.post('/:id/register', async (req, res) => {
  try {
    const upd = await Event.findByIdAndUpdate(req.params.id, { $inc: { registrants: 1 } }, { new: true });
    res.json(upd);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const { title, description, dateTime, venue, organizer, type, department, imageUrl } = req.body;
    const upd = await Event.findByIdAndUpdate(
      req.params.id,
      { title, description, dateTime, venue, organizer, type, department, imageUrl },
      { new: true }
    );
    res.json(upd);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Past events
router.get('/past/all', async (_req, res) => {
  try {
    const now = new Date();
    const items = await Event.find({ dateTime: { $lt: now } }).sort({ dateTime: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Seed sample
router.post('/seed', async (_req, res) => {
  try {
    const count = await Event.countDocuments();
    if (count > 0) return res.json({ message: 'Already seeded' });
    const docs = await Event.insertMany([
      {
        title: 'Alumni Reunion 2025',
        description: 'Gathering of alumni with networking and awards.',
        dateTime: new Date('2025-12-15T17:00:00'),
        venue: 'Chitkara University Auditorium',
        organizer: 'Alumni Cell',
        type: 'Reunion',
        department: 'CSE',
        imageUrl: ''
      },
      {
        title: 'Tech Webinar on AI',
        description: 'Online webinar covering latest advances in AI.',
        dateTime: new Date('2025-11-20T19:00:00'),
        venue: 'Online',
        organizer: 'Dept. of CSE',
        type: 'Webinar',
        department: 'CSE',
        imageUrl: ''
      },
      {
        title: 'Placement Drive by Infosys',
        description: 'Campus placement drive including written and interview rounds.',
        dateTime: new Date('2026-01-05T10:00:00'),
        venue: 'Main Campus',
        organizer: 'T&P Cell',
        type: 'Placement',
        department: 'ECE',
        imageUrl: ''
      }
    ]);
    res.json({ inserted: docs.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
