const express = require('express');
const router = express.Router();
const multer = require('multer');
const uploadFile = require('../service/storage.service');
const songModel = require("../models/song.model")


const upload = multer({ storage: multer.memoryStorage() });

router.post("/songs", upload.fields([
    {name:"audio", maxCount:1},
    {name:"poster", maxCount:1}

]), async (req, res) => {
    console.log(req.body);
    console.log(req.files)
    const audioData = await uploadFile(req.files["audio"][0]);
    const posterData = await uploadFile(req.files["poster"][0]);
    const song = await songModel.create({
        title:req.body.title,
        artist:req.body.artist,
        audio:audioData.url,
        poster:posterData.url,
        mood: req.body.mood
    })

    
    console.log(audioData)
    console.log(posterData)
    res.status(201).json({
        message: "Song created successfully",
        song: song
    })
});

router.get('/songs',async (req,res)=>{
    const {mood} = req.query;
    const songs = await songModel.find({
        mood
    })
    res.status(200).json({
        message:"songs fetched success",
        songs
    })
})
module.exports = router;