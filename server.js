const express = require('express');
const app     = express();
const db      = require('./src/config/db');

require('dotenv').config();
const PORT    = process.env.PORT || 3000

const bodyParser = require('body-parser');
app.use(bodyParser.json());  // req.body

// Using Passport Middleware for Authentication
const passport = require('./src/config/passport');
app.use(passport.initialize());
const localAuthMiddleware = passport.authenticate('local', { session: false});

const logRequest = (req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.path}`);
    next();
  };  
app.use(logRequest);

const userRoutes = require('./src/routes/userRoutes');
app.use('/user', userRoutes);

const postRoutes = require('./src/routes/postRoutes');
app.use('/post', postRoutes);

app.listen(PORT, () => {
    console.log('Listening on port 3000');
})