const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the blueprint for a Skin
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
      // You can enforce specific values to prevent typos
      enum: ['Consumer Grade', 'Industrial Grade', 'Mil-Spec', 'Restricted', 'Classified', 'Covert', 'Contraband'],
      trim: true
    },
    imageUrl: {
      type: String,
      required: false
    },
    // This is the most important field for creating a relationship
    collectionId: {
      type: Schema.Types.ObjectId, // This is a special data type for IDs
      ref: 'Collection',           // This tells Mongoose, "The ID stored here refers to a document in the 'Collection' model."
      required: true
    }
  },
  {
    timestamps: true
  }
);

const Skin = mongoose.model('Skin', skinSchema);

module.exports = Skin;
