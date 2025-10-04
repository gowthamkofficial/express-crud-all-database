/**
 * @swagger
 * tags:
 *   name: Items
 *   description: API endpoints for items
 */

const express = require('express');
const router = express.Router();
const { ObjectId } = require('mongodb');
const { getDB } = require('./database');
const itemSchema = require('./itemSchema');

/**
 * @swagger
 * /items:
 *   get:
 *     summary: Get all items
 *     tags: [Items]
 *     responses:
 *       200:
 *         description: Returns an array of items
 */
router.get('/', async (req, res) => {
  const db = getDB();

  try {
    const items = await db.collection('items').find().toArray();
    res.json(items);
  } catch (err) {
    console.error('Failed to fetch items:', err);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

/**
 * @swagger
 * /items/{id}:
 *   get:
 *     summary: Get a single item by ID
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the item
 *     responses:
 *       200:
 *         description: Returns the item with the specified ID
 *       404:
 *         description: Item not found
 */
router.get('/:id', async (req, res) => {
  const itemId = req.params.id;
  const db = getDB();

  try {
    const item = await db.collection('items').findOne({ _id: ObjectId(itemId) });
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(item);
  } catch (err) {
    console.error('Failed to fetch item:', err);
    res.status(500).json({ error: 'Failed to fetch item' });
  }
});

/**
 * @swagger
 * /items:
 *   post:
 *     summary: Create a new item
 *     tags: [Items]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       201:
 *         description: Returns the newly created item
 *       400:
 *         description: Bad request
 */
router.post('/', async (req, res) => {
  const newItem = req.body;
  const { error } = itemSchema.validate(newItem);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const db = getDB();

  try {
    const result = await db.collection('items').insertOne(newItem);
    res.status(201).json(result.ops[0]);
  } catch (err) {
    console.error('Failed to create item:', err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

/**
 * @swagger
 * /items/{id}:
 *   put:
 *     summary: Update an item by ID
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       200:
 *         description: Returns the updated item
 *       404:
 *         description: Item not found
 *       400:
 *         description: Bad request
 */
router.put('/:id', async (req, res) => {
  const itemId = req.params.id;
  const updatedItem = req.body;
  const { error } = itemSchema.validate(updatedItem);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const db = getDB();

  try {
    const result = await db.collection('items').findOneAndUpdate(
      { _id: ObjectId(itemId) },
      { $set: updatedItem },
      { returnOriginal: false }
    );

    if (!result.value) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(result.value);
  } catch (err) {
    console.error('Failed to update item:', err);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

/**
 * @swagger
 * /items/{id}:
 *   delete:
 *     summary: Delete an item by ID
 *     tags: [Items]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: ID of the item
 *     responses:
 *       200:
 *         description: Returns the deleted item
 *       404:
 *         description: Item not found
 */
router.delete('/:id', async (req, res) => {
  const itemId = req.params.id;
  const db = getDB();

  try {
    const result = await db.collection('items').findOneAndDelete({ _id: ObjectId(itemId) });

    if (!result.value) {
      return res.status(404).json({ error: 'Item not found' });
    }

    res.json(result.value);
  } catch (err) {
    console.error('Failed to delete item:', err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

module.exports = router;
