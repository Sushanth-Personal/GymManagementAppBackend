const express = require('express');
const router = express.Router();
const User = require('../models/User');

// POST /api/member/complete-workout
router.post('/complete-workout', async (req, res) => {
    const { userId } = req.body;
    try {
        const user = await User.findById(userId);
        
        // Logic: Give 50 XP per workout
        user.xp += 50;
        user.workoutsCompleted += 1;

        // Level Up Logic: Level = floor(XP / 500) + 1
        const calculatedLevel = Math.floor(user.xp / 500) + 1;
        user.level = calculatedLevel;

        await user.save();
        res.json({ xp: user.xp, level: user.level, workouts: user.workoutsCompleted });
    } catch (err) {
        res.status(500).json({ error: "Tracking failed" });
    }
});

// GET /api/member/profile/:userId
router.get('/profile/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).select('-password');
        res.json(user);
    } catch (err) {
        res.status(404).json({ error: "User not found" });
    }
});

module.exports = router;