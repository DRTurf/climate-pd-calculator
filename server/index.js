require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');
const path = require('path');
const mongoose = require('mongoose');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API routes
app.use('/api', require('./routes/api'));

// Serve React build in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../client/dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../client/dist/index.html'));
  });
}

// MongoDB connection (optional)
const MONGO_URI = process.env.MONGODB_URI;
if (MONGO_URI) {
  mongoose.connect(MONGO_URI)
    .then(() => console.log('MongoDB connected — calculation history enabled'))
    .catch(err => console.log('MongoDB not connected — history disabled:', err.message));
} else {
  console.log('No MONGODB_URI — running without history persistence');
}

app.listen(PORT, () => {
  console.log(`Climate PD Calculator API running on port ${PORT}`);
});
