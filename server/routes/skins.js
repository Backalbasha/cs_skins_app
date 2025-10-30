const express = require('express');
const router = express.Router();
const Skin = require('../models/Skin');

router.get('/', async (req, res) => {
  try {
    const skins = await Skin.find().populate('collectionId');
    res.json(skins);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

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


router.put('/:id', async (req, res) => {
  try {
    const updatedSkin = await Skin.findByIdAndUpdate(req.params.id, req.body, { new: true }).populate('collectionId');
    if (!updatedSkin) {
      return res.status(404).json({ message: 'Cannot find skin' });
    }
    res.json(updatedSkin);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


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

