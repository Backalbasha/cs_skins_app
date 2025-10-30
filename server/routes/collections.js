const express = require('express');
const router = express.Router();
const Collection = require('../models/Collection');
const Skin = require('../models/Skin'); 

router.get('/', async (req, res) => {
  try {
    const collections = await Collection.find();
    res.json(collections);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/', async (req, res) => {
  const { name, releaseDate, imageUrl } = req.body;
  const newCollection = new Collection({ name, releaseDate, imageUrl });
  try {
    const savedCollection = await newCollection.save();
    res.status(201).json(savedCollection);
  } catch (error) {
    res.status(400).json({ message: 'Error creating collection' });
  }
});

router.put('/:id', async (req, res) => {
    try {
        const updatedCollection = await Collection.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updatedCollection) {
            return res.status(404).json({ message: 'Collection not found' });
        }
        res.json(updatedCollection);
    } catch (error) {
        res.status(400).json({ message: 'Error updating collection' });
    }
});


router.delete('/:id', async (req, res) => {
  try {
    const collectionId = req.params.id;

    const collection = await Collection.findById(collectionId);
    if (!collection) {
      return res.status(404).json({ message: 'Collection not found' });
    }

    await Skin.deleteMany({ collectionId: collectionId });

    await collection.deleteOne();

    res.json({ message: 'Collection and all associated skins deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

