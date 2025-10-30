const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const skinSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    weapon: {
      type: String,
      required: true,
      trim: true
    },
    rarity: {
      type: String,
      required: true,
      enum: ['Consumer Grade', 'Industrial Grade', 'Mil-Spec', 'Restricted', 'Classified', 'Covert', 'Contraband'],
      trim: true
    },
    imageUrl: {
      type: String,
      required: false
    },
    collectionId: {
      type: Schema.Types.ObjectId, 
      ref: 'Collection',           
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Skin = mongoose.model('Skin', skinSchema);

module.exports = Skin;
