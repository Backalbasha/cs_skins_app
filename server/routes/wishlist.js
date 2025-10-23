const express = require('express');
const router = express.Router();
const WishlistItem = require('../models/WishlistItem');
const { protect } = require('../middleware/authMiddleware'); // Import our gatekeeper

// --- GET /api/wishlist ---
// Get all wishlist items for the logged-in user
router.get('/', protect, async (req, res) => {
  try {
    const wishlistItems = await WishlistItem.find({ userId: req.user.id }).populate('skinId');
    res.json(wishlistItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// --- POST /api/wishlist ---
// Add a skin to the logged-in user's wishlist
router.post('/', protect, async (req, res) => {
  const { skinId } = req.body;
  try {
    const newItem = new WishlistItem({
      userId: req.user.id,
      skinId,
    });
    const savedItem = await newItem.save();
    res.status(201).json(savedItem);
  } catch (error) {
     // This will catch if the user tries to add the same skin twice
    if (error.code === 11000) {
      return res.status(400).json({ message: 'This item is already in your wishlist.' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});

// --- DELETE /api/wishlist/:id ---
// Remove a skin from the logged-in user's wishlist
router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await WishlistItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    // Ensure the user trying to delete the item is the one who owns it
    if (item.userId.toString() !== req.user.id) {
      return res.status(401).json({ message: 'Not authorized.' });
    }

    await item.deleteOne();
    res.json({ message: 'Item removed from wishlist.' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
