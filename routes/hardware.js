const express = require('express');
const router = express.Router();
const User = require('../models/User');

// GET /api/hardware/unlock/:userId
router.get('/unlock/:userId', async (req, res) => {
    try {
        const user = await User.findById(req.params.userId).lean();
        const now = new Date();

        if (user && user.isPaid && new Date(user.expiryDate) > now) {
            // Logic: Give 10 XP just for showing up!
            await User.findByIdAndUpdate(req.params.userId, { $inc: { xp: 10 } });
            return res.status(200).send("1"); 
        }
        res.status(403).send("0");
    } catch (err) {
        res.status(400).send("0");
    }
});

module.exports = router;