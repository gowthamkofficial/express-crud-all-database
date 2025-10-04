const express = require('express');
const router = express.Router();
const { getConnection } = require('./database');
const itemSchema = require('./itemSchema');

/**
 * @swagger
 * components:
 *   schemas:
 *     Item:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 */

/**
 * @swagger
 * /items:
 *   get:
 *     summary: Get all items
 *     responses:
 *       200:
 *         description: Successful response with an array of items
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Item'
 */
router.get('/items', (req, res) => {
  getConnection((err, connection) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to connect to the database' });
    }

    const query = 'SELECT * FROM items';

    connection.query(query, (err, results) => {
      connection.release();

      if (err) {
        console.error('Failed to fetch items:', err);
        return res.status(500).json({ error: 'Failed to fetch items' });
      }

      res.json(results);
    });
  });
});

/**
 * @swagger
 * /items:
 *   post:
 *     summary: Create a new item
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       200:
 *         description: Successful response with the inserted item ID
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 insertedId:
 *                   type: integer
 */
router.post('/items', (req, res) => {
  const { error } = itemSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const name = req.body.name;

  getConnection((err, connection) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to connect to the database' });
    }

    const query = 'INSERT INTO items (name) VALUES (?)';
    const values = [name];

    connection.query(query, values, (err, result) => {
      connection.release();

      if (err) {
        console.error('Failed to create item:', err);
        return res.status(500).json({ error: 'Failed to create item' });
      }

      res.json({ insertedId: result.insertId });
    });
  });
});

/**
 * @swagger
 * /items/{id}:
 *   put:
 *     summary: Update an item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the item to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Item'
 *     responses:
 *       200:
 *         description: Successful response with a message
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.put('/items/:id', (req, res) => {
  const { error } = itemSchema.validate(req.body);

  if (error) {
    return res.status(400).json({ error: error.details[0].message });
  }

  const id = req.params.id;
  const name = req.body.name;

  getConnection((err, connection) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to connect to the database' });
    }

    const query = 'UPDATE items SET name = ? WHERE id = ?';
    const values = [name, id];

    connection.query(query, values, (err, result) => {
      connection.release();

      if (err) {
        console.error('Failed to update item:', err);
        return res.status(500).json({ error: 'Failed to update item' });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Item not found' });
      }

      res.json({ message: 'Item updated successfully' });
    });
  });
});

/**
 * @swagger
 * /items/{id}:
 *   delete:
 *     summary: Delete an item by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID of the item to delete
 *     responses:
 *       200:
 *         description: Successful response with a message
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 */
router.delete('/items/:id', (req, res) => {
  const id = req.params.id;

  getConnection((err, connection) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to connect to the database' });
    }

    const query = 'DELETE FROM items WHERE id = ?';
    const values = [id];

    connection.query(query, values, (err, result) => {
      connection.release();

      if (err) {
        console.error('Failed to delete item:', err);
        return res.status(500).json({ error: 'Failed to delete item' });
      }

      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Item not found' });
      }

      res.json({ message: 'Item deleted successfully' });
    });
  });
});

module.exports = router;
