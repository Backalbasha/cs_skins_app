const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const wishlistItemSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User', 
    required: true,
  },
  skinId: {
    type: Schema.Types.ObjectId,
    ref: 'Skin', 
    required: true,
  },
}, { timestamps: true });


wishlistItemSchema.index({ userId: 1, skinId: 1 }, { unique: true });

module.exports = mongoose.model('WishlistItem', wishlistItemSchema);
