const express = require('express');
const Token = require('../models/Token');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// Move a token up or down in the waiting line
router.patch('/:id/move', async (req, res) => {
  try {
    const { direction } = req.body;

    const token = await Token.findById(req.params.id);

    let neighbor;
    if (direction === 'up') {
      neighbor = await Token.findOne({
        queue: token.queue,
        status: 'waiting',
        position: { $lt: token.position },
      }).sort({ position: -1 });
    } else {
      neighbor = await Token.findOne({
        queue: token.queue,
        status: 'waiting',
        position: { $gt: token.position },
      }).sort({ position: 1 });
    }

    if (!neighbor) {
      return res.json(token); // already at top or bottom
    }

    const tempPosition = token.position;
    token.position = neighbor.position;
    neighbor.position = tempPosition;

    await token.save();
    await neighbor.save();

    res.json(token);
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// Assign token for service 
router.patch('/:id/assign', async (req, res) => {
  try {
    const { meetLink } = req.body;

    const token = await Token.findById(req.params.id);

    token.status = 'serving';
    token.calledAt = new Date();
    token.meetLink = meetLink;

    await token.save();

    res.json(token);
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// Mark a token as completed 
router.patch('/:id/complete', async (req, res) => {
  try {
    const token = await Token.findById(req.params.id);

    token.status = 'completed';
    token.completedAt = new Date();

    await token.save();

    res.json(token);
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// Cancel a token
router.patch('/:id/cancel', async (req, res) => {
  try {
    const token = await Token.findById(req.params.id);

    token.status = 'cancelled';
    token.completedAt = new Date();

    await token.save();

    res.json(token);
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;