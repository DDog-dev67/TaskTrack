
const requireAuth = (req, res, next) => {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }

    // Remember where the user wanted to go
    req.session.returnTo = req.originalUrl;

    res.redirect('/auth/login');
};

module.exports = requireAuth;
