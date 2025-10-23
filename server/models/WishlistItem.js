const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const wishlistItemSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User', // Creates a link to the User model
    required: true,
  },
  skinId: {
    type: Schema.Types.ObjectId,
    ref: 'Skin', // Creates a link to the Skin model
    required: true,
  },
}, { timestamps: true });

// Ensure a user can't add the same skin twice
wishlistItemSchema.index({ userId: 1, skinId: 1 }, { unique: true });

module.exports = mongoose.model('WishlistItem', wishlistItemSchema);
