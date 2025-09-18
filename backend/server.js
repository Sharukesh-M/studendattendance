const express = require('express');
const cors = require('cors');
const authRoutes = require('./src/routes/auth');

const app = express();
const port = 5000;

app.use(express.json());
app.use(cors());

// Use your authentication routes
app.use('/api/auth', authRoutes);

app.get('/', (req, res) => {
    res.send('Backend is running!');
});

app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});