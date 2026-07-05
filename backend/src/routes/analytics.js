const express = require('express');
const Token = require('../models/Token');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// Small helper: turns a Date into a "YYYY-MM-DD" string, for grouping by day
function toDateString(date) {
  return date.toISOString().split('T')[0];
}

// Analytics for one queue
router.get('/:queueId', async (req, res) => {
  try {
    const tokens = await Token.find({ queue: req.params.queueId });

    const waitingCount = tokens.filter((t) => t.status === 'waiting').length;
    const servingCount = tokens.filter((t) => t.status === 'serving').length;
    const completedTokens = tokens.filter((t) => t.status === 'completed');
    const cancelledCount = tokens.filter((t) => t.status === 'cancelled').length;

    // Wait time = called-created
    const calledTokens = tokens.filter((t) => t.calledAt);
    let totalWaitMs = 0;
    calledTokens.forEach((t) => {
      totalWaitMs += t.calledAt - t.createdAt;
    });
    const avgWaitMs = calledTokens.length > 0 ? totalWaitMs / calledTokens.length : 0;

    // Service time = Completed-Called
    let totalServiceMs = 0;
    completedTokens.forEach((t) => {
      totalServiceMs += t.completedAt - t.calledAt;
    });
    const avgServiceMs = completedTokens.length > 0 ? totalServiceMs / completedTokens.length : 0;

// Daily trend: how many users joined this queue in the last 7 days
const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

const recentTokens = tokens.filter((t) => t.createdAt >= sevenDaysAgo);

    const dailyCounts = {}; 
    recentTokens.forEach((t) => {
      const day = toDateString(t.createdAt);
      dailyCounts[day] = (dailyCounts[day] || 0) + 1;
    });

    const dailyTrend = Object.keys(dailyCounts)
      .sort()
      .map((day) => ({ date: day, count: dailyCounts[day] }));

    // Today's completed candidates, with how long their interview took
    const todayString = toDateString(new Date());

    const todayCompleted = completedTokens
      .filter((t) => toDateString(t.completedAt) === todayString)
      .map((t) => ({
        personName: t.personName,
        durationMinutes: Math.round((t.completedAt - t.calledAt) / 60000),
      }));

    res.json({
      totalCount: tokens.length,
      waitingCount: waitingCount,
      servingCount: servingCount,
      completedCount: completedTokens.length,
      cancelledCount: cancelledCount,
      avgWaitMinutes: Math.round(avgWaitMs / 60000),
      avgServiceMinutes: Math.round(avgServiceMs / 60000),
      dailyTrend: dailyTrend,
      todayCompleted: todayCompleted,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

module.exports = router;