const express = require('express');
const router = express.Router();
const Skin = require('../models/Skin');

// ... (GET all skins route remains the same)
router.get('/', async (req, res) => {
  try {
    const skins = await Skin.find().populate('collectionId');
    res.json(skins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ... (POST new skin route remains the same)
router.post('/', async (req, res) => {
  const skin = new Skin({
    name: req.body.name,
    weapon: req.body.weapon,
    rarity: req.body.rarity,
    collectionId: req.body.collectionId
  });
  try {
    const newSkin = await skin.save();
    res.status(201).json(newSkin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// --- THIS IS THE CORRECTED ROUTE ---
// Update one skin
router.put('/:id', async (req, res) => {
  try {
    // We add .populate('collectionId') here to ensure the response includes the full collection object
    const updatedSkin = await Skin.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('collectionId');
    if (!updatedSkin) {
      return res.status(404).json({ message: 'Cannot find skin' });
    }
    res.json(updatedSkin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


// ... (DELETE skin route remains the same)
router.delete('/:id', async (req, res) => {
  try {
    const skin = await Skin.findByIdAndDelete(req.params.id);
    if (!skin) {
      return res.status(404).json({ message: 'Cannot find skin' });
    }
    res.json({ message: 'Skin deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware for getting skin by ID (can be used for GET, PUT, DELETE by ID if refactored, but not necessary now)
// This part is not changed and not strictly necessary for the current setup to work.
async function getSkin(req, res, next) {
  let skin;
  try {
    skin = await Skin.findById(req.params.id);
    if (skin == null) {
      return res.status(404).json({ message: 'Cannot find skin' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
  res.skin = skin;
  next();
}


module.exports = router;

