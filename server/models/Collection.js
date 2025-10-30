const mongoose = require('mongoose');

const collectionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, 
      trim: true,     
      unique: true    
    },
    releaseDate: {
      type: Date,
      required: false 
    },
    imageUrl: {
      type: String,
      required: false
    }
  },
  {
    timestamps: true
  }
);

const Collection = mongoose.model('Collection', collectionSchema);

module.exports = Collection;
