
const express = require('express');
const passport = require('passport');

const router = express.Router();

// Display the login page
router.get('/login', (req, res) => {
    res.render('auth/login', {
        title: 'Sign in to TaskTrack'
    });
});

// Google login
router.get('/google',
    passport.authenticate('google', {
        scope: ['profile', 'email']
    })
);

// Google login callback
router.get('/google/callback',
    passport.authenticate('google', {
        failureRedirect: '/auth/login'
    }),
    (req, res) => {
        const redirectTo = req.session.returnTo || '/assignments';
        delete req.session.returnTo;
        res.redirect(redirectTo);
    }
);

// GitHub login
router.get('/github',
    passport.authenticate('github', {
        scope: ['user:email']
    })
);

// GitHub login callback
router.get('/github/callback',
    passport.authenticate('github', {
        failureRedirect: '/auth/login'
    }),
    (req, res) => {
        const redirectTo = req.session.returnTo || '/assignments';
        delete req.session.returnTo;
        res.redirect(redirectTo);
    }
);

// Log out
router.post('/logout', (req, res, next) => {
    req.logout((error) => {
        if (error) {
            return next(error);
        }

        req.session.destroy((error) => {
            if (error) {
                return next(error);
            }

            res.clearCookie('connect.sid');
            res.redirect('/');
        });
    });
});

module.exports = router;
