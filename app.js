
// Load environment variables
require('dotenv').config();

// Import required packages
const express = require('express');
const path = require('path');
const methodOverride = require('method-override');
const session = require('express-session');
const {MongoStore} = require('connect-mongo');

// Import routes and database connection
const assignmentRoutes = require('./routes/assignmentRoutes');
const authRoutes = require('./routes/authRoutes');
const connectDB = require('./config/database');

// Import Passport configuration
const passport = require('./config/passport');

// Initialize Express
const app = express();

// Trust the Render proxy so secure cookies work correctly
app.set('trust proxy', 1);

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Allow the application to receive form data
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// Use method override for PUT and DELETE requests
app.use(methodOverride('_method'));

// Configure sessions and store them in MongoDB
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGODB_URI
    }),
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        httpOnly: true,
        sameSite: 'lax',
        maxAge: 24 * 60 * 60 * 1000
    }
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Make the logged-in user available in EJS files
app.use((req, res, next) => {
    res.locals.currentUser = req.user;
    next();
});

// Homepage route
app.get('/', (req, res) => {
    res.render('home', {
        title: 'TaskTrack'
    });
});

// Authentication routes
app.use('/auth', authRoutes);

// Assignment routes
app.use('/assignments', assignmentRoutes);

// Start the application after connecting to MongoDB
const startServer = async () => {
    await connectDB();

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`TaskTrack is running on port ${PORT}`);
    });
};

// Run the application
startServer();
