const express = require('express');
const router = express.Router();
const database = require('./database');

// Get all items
router.get('/items', async (req, res) => {
  try {
    const results = await database.query('SELECT * FROM items');
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

// Get a single item by ID
router.get('/items/:id', async (req, res) => {
  try {
    const results = await database.query(
      'SELECT * FROM items WHERE id = ?',
      [req.params.id]
    );
    if (results.length > 0) {
      res.json(results[0]);
    } else {
      res.status(404).json({ error: 'Item not found.' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

// Create a new item
router.post('/items', async (req, res) => {
  const { name, description } = req.body;

  try {
    await database.query('INSERT INTO items (name, description) VALUES (?, ?)', [
      name,
      description,
    ]);
    res.status(201).json({ message: 'Item created successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

// Update an item by ID
router.put('/items/:id', async (req, res) => {
  const { name, description } = req.body;

  try {
    await database.query('UPDATE items SET name = ?, description = ? WHERE id = ?', [
      name,
      description,
      req.params.id,
    ]);
    res.json({ message: 'Item updated successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

// Delete an item by ID
router.delete('/items/:id', async (req, res) => {
  try {
    await database.query('DELETE FROM items WHERE id = ?', [req.params.id]);
    res.json({ message: 'Item deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Something went wrong.' });
  }
});

module.exports = router;
