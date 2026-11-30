
const passport = require('passport');
const GoogleStrategy = require('passport-google-oauth20').Strategy;
const GitHubStrategy = require('passport-github2').Strategy;

const User = require('../models/user');

// Save the user's database ID in the session
passport.serializeUser((user, done) => {
    done(null, user.id);
});

// Retrieve the user when a session is restored
passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error);
    }
});

// Find an existing account or create a new one
const findOrCreateUser = async (provider, profile) => {
    const providerId = profile.id;

    const userData = {
        provider,
        providerId,
        displayName: profile.displayName || 'TaskTrack User',
        email: profile.emails?.[0]?.value || '',
        profilePicture: profile.photos?.[0]?.value || ''
    };

    return User.findOneAndUpdate(
        { provider, providerId },
        { $set: userData },
        { new: true, upsert: true, runValidators: true }
    );
};

// Google authentication
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: 'https://tasktrack-ns07.onrender.com/auth/google/callback'
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const user = await findOrCreateUser('google', profile);
        done(null, user);
    } catch (error) {
        done(error);
    }
}));

// GitHub authentication
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: 'https://tasktrack-ns07.onrender.com/auth/github/callback',
    scope: ['user:email']
}, async (accessToken, refreshToken, profile, done) => {
    try {
        const user = await findOrCreateUser('github', profile);
        done(null, user);
    } catch (error) {
        done(error);
    }
}));

module.exports = passport;
