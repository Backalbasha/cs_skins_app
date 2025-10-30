const express = require('express');
const router = express.Router();
const WishlistItem = require('../models/WishlistItem');
const { protect } = require('../middleware/authMiddleware'); 


router.get('/', protect, async (req, res) => {
  try {
    const wishlistItems = await WishlistItem.find({ userId: req.user.id }).populate('skinId');
    res.json(wishlistItems);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});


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
    if (error.code === 11000) {
      return res.status(400).json({ message: 'This item is already in your wishlist.' });
    }
    res.status(500).json({ message: 'Server error' });
  }
});


router.delete('/:id', protect, async (req, res) => {
  try {
    const item = await WishlistItem.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ message: 'Item not found.' });
    }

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
