//Handles authentication, file uploading and saving music.
const musicModel = require("../model/music.model");
const albumModel = require("../model/album.model")
const {uploadFile} = require("../services/storage.services");
const jwt = require("jsonwebtoken");

async function createMusic(req,res) {
    const token = req.cookies.token;//Extracts the JWT token from the browser cookies.This token was generated during login or registration.

    if(!token){
        return res.status(401).json({message: "Unauthorized"})
    }

    try {
        const decoded = jwt.verify(token,process.env.JWT_SECRET)//jwt.verify() checks whether the token is valid using the secret key.

        if(decoded.role !== "artist"){
            return res.status(403).json({message:" You don't have access to create an music"})
        }
    

    const {title} = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString('base64'))

    const music = await musicModel.create({
        uri: result.url,
        title,
        artist: decoded.id,
    })

    res.status(201).json({
        message: "Music created successfully",
        music: {
            id: music._id,
            uri: music.uri,
            title: music.title,
            artist: music.artist,
        }
    })
    
    }catch (error) {
        console.log(error);
        return res.status(500).json({
             message: error.message
        });
}
}


async function createAlbum(req,res) {
    const token = req.cookies.token;
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }

    try {
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if(decoded.role !== "artist"){
            return res.status(403).json({message: "You don't have access to create an album"})
        }

        const {title,musicIds} = req.body;

        const album = await albumModel.create({
            title,
            artist: decoded.id,
            musics: musicIds, 
        })

        res.status(201).json({
            message: "Album Created successfully",
            album:{
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics,
            }
        })


    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: "Unauthorized"})
    }
}

module.exports = {createMusic, createAlbum}