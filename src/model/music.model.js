/*
Defines the structure of music in MongoDB.
*/
const mongoose = require('mongoose');

const musicSchema = new mongoose.Schema({
    //Stores the URL of the uploaded music file.->store the URL in MongoDB
    uri:{
        type: String,
        required: true,
    },
    title:{
        type: String,
        required: true,
    },
    artist:{
        type: mongoose.Schema.ObjectId,
        ref: "user",
        required: true,
    }
})

const musicModel = mongoose.model("music", musicSchema)

module.exports = musicModel;