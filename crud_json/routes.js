// routes.js

const express = require('express');
const router = express.Router();
const database = require('./database');


// Create
router.post('/', (req, res) => { 
  const newItem = database.create(req.body); 
  res.json(newItem);
});

// Read
router.get('/', (req, res) => {
  const allItems = database.read();  
  res.json(allItems);
});

// Update
router.put('/:id', (req, res) => {
  const index = parseInt(req.params.id);
  const updatedItem = database.update(index, req.body);
  if (updatedItem) {
    res.json(updatedItem);
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
});

// Delete
router.delete('/:id', (req, res) => {
  const index = parseInt(req.params.id);
  const deletedItem = database.remove(index);
  if (deletedItem) {
    res.json(deletedItem);
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
});

module.exports = router;
