const express = require('express');
const router = express.Router();
const Item = require('./schema');

// Read all items
router.get('/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    console.error('Failed to fetch items:', err);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// Create an item
router.post('/items', async (req, res) => {
  try {
    const newItem = new Item({ name: req.body.name });
    await newItem.save();
    res.json(newItem);
  } catch (err) {
    console.error('Failed to create item:', err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// Update an item by ID
router.put('/items/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const updatedItem = await Item.findByIdAndUpdate(
      id,
      { name: req.body.name },
      { new: true }
    );
    if (updatedItem) {
      res.json(updatedItem);
    } else {
      res.status(404).json({ error: 'Item not found' });
    }
  } catch (err) {
    console.error('Failed to update item:', err);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// Delete an item by ID
router.delete('/items/:id', async (req, res) => {
  const id = req.params.id;
  try {
    const deletedItem = await Item.findByIdAndDelete(id);
    if (deletedItem) {
      res.json({ message: 'Item deleted successfully' });
    } else {
      res.status(404).json({ error: 'Item not found' });
    }
  } catch (err) {
    console.error('Failed to delete item:', err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

module.exports = router;
