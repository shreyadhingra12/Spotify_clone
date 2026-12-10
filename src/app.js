const express = require('express');
const cookieParser = require('cookie-parser');

const app = express();
app.use(express.json());// we used this middle wale taki req.body m data aa sake
app.use(cookieParser());// we used this middleware taki cookies m ham data set kar sake and jo data cookies se aae usko set kar sake

module.exports = app;