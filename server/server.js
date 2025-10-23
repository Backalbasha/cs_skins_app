const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// --- Database Connection ---
const MONGO_URI = 'mongodb://localhost:27017/csSkinsDB';
mongoose.connect(MONGO_URI)
  .then(() => console.log('Successfully connected to MongoDB'))
  .catch(err => console.error('Connection error', err));

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- API Routes ---
const collectionRoutes = require('./routes/collections');
app.use('/api/collections', collectionRoutes);

const skinRoutes = require('./routes/skins');
app.use('/api/skins', skinRoutes);

const userRoutes = require('./routes/users');
app.use('/api/users', userRoutes);

// --- ADD THIS ---
const wishlistRoutes = require('./routes/wishlist');
app.use('/api/wishlist', wishlistRoutes);
// ---------------

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


