const express = require('express');
const Queue = require('../models/Queue');
const Token = require('../models/Token');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth); // every route below needs a logged in manager

// Create a new queue
router.post('/', async (req, res) => {
  try {
    const { name } = req.body;

    const queue = await Queue.create({
      name: name,
      manager: req.manager.id,
    });

    res.json(queue);
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// Get all queues for the logged in manager
router.get('/', async (req, res) => {
  try {
    const queues = await Queue.find({ manager: req.manager.id });
    res.json(queues);
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// Get one queue with its waiting and serving tokens
router.get('/:id', async (req, res) => {
  try {
    const queue = await Queue.findById(req.params.id);

    const tokens = await Token.find({
      queue: req.params.id,
      status: 'waiting',
    }).sort({ position: 1 });

    const serving = await Token.find({
      queue: req.params.id,
      status: 'serving',
    });

    res.json({ queue: queue, tokens: tokens, serving: serving });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// Add a new token to a queue
router.post('/:id/tokens', async (req, res) => {
  try {
    const { personName } = req.body;

    const queue = await Queue.findById(req.params.id);

    queue.tokenCounter = queue.tokenCounter + 1;
    await queue.save();

    const lastToken = await Token.findOne({
      queue: queue._id,
      status: 'waiting',
    }).sort({ position: -1 });

    const nextPosition = lastToken ? lastToken.position + 1 : 1;

    const token = await Token.create({
      queue: queue._id,
      tokenNumber: queue.tokenCounter,
      personName: personName,
      position: nextPosition,
    });

    res.json(token);
  } catch (err) {
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;