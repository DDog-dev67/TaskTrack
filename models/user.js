
const mongoose = require('mongoose');

// Store information about users who sign in with Google or GitHub
const userSchema = new mongoose.Schema({
    provider: {
        type: String,
        required: true,
        enum: ['google', 'github']
    },
    providerId: {
        type: String,
        required: true
    },
    displayName: {
        type: String,
        required: true
    },
    email: {
        type: String,
        default: ''
    },
    profilePicture: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

// Prevent duplicate accounts from the same provider
userSchema.index({ provider: 1, providerId: 1 }, { unique: true });

module.exports = mongoose.model('User', userSchema);
