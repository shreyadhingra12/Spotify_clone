const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const musicRoutes = require('./routes/music.routes');

const app = express();
app.use(express.json());// we used this middle wale taki req.body m data aa sake
app.use(cookieParser());// we used this middleware taki cookies m ham data set kar sake and jo data cookies se aae usko set kar sake

app.use('/api/auth', authRoutes);
app.use('/api/music', musicRoutes);

module.exports = app;