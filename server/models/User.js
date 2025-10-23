const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true, // No two users can have the same email
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['Member', 'Admin'], // Role must be one of these two values
    default: 'Member' // New users are Members by default
  }
}, { timestamps: true });


// --- Password Hashing Middleware ---
// This function runs automatically *before* a user document is saved.
userSchema.pre('save', async function(next) {
  // `this` refers to the user document that is about to be saved.
  
  // We only want to hash the password if it's new or has been modified.
  if (!this.isModified('password')) {
    return next();
  }

  try {
    // Generate a "salt" - a random string to make the hash more secure.
    const salt = await bcrypt.genSalt(10);
    // Hash the plain-text password with the salt.
    const hashedPassword = await bcrypt.hash(this.password, salt);
    // Replace the plain-text password with the hashed password.
    this.password = hashedPassword;
    next();
  } catch (error) {
    next(error);
  }
});

module.exports = mongoose.model('User', userSchema);

