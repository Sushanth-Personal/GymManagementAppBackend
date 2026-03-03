const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// --- PLUG IN THE ROUTES ---
app.use('/api/hardware', require('./routes/hardware'));
app.use('/api/member', require('./routes/member'));

// Keep-awake route
app.get('/ping', (req, res) => res.send('Awake'));

mongoose.connect(process.env.MONGO_URI)
    .then(() => app.listen(process.env.PORT || 3000, () => console.log("System Online")))
    .catch(err => console.log(err));