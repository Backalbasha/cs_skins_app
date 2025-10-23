const mongoose = require('mongoose');

// A Schema is the blueprint for the data in a collection.
const collectionSchema = new mongoose.Schema(
  {
    // The name of the collection (e.g., "The Kilowatt Collection")
    name: {
      type: String,
      required: true, // This field must be provided
      trim: true,     // Removes whitespace from the beginning and end
      unique: true    // No two collections can have the same name
    },
    // The date the collection was released
    releaseDate: {
      type: Date,
      required: false // This field is optional
    },
    // A URL to an image of the collection case or logo
    imageUrl: {
      type: String,
      required: false
    }
  },
  {
    // This option automatically adds `createdAt` and `updatedAt` fields
    timestamps: true
  }
);

// A Model is a wrapper on the Schema that provides an interface
// to the database for creating, querying, updating, deleting records, etc.
const Collection = mongoose.model('Collection', collectionSchema);

module.exports = Collection;
