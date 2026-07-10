const express = require('express');
const mongoose = require('mongoose');
const serviceRoutes = require('./routes/serviceRoutes');

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Routes - Is se saare endpoints /api/services banenge
app.use('/api', serviceRoutes);

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/serviceDB')
  .then(() => console.log('MongoDB Connected Successfully... ✅'))
  .catch((err) => console.error('MongoDB Connection Failed... ❌', err));

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}... 🚀`);
});