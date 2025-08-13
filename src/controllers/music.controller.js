const musicModel = require('../models/music.model')

const musicController = async (req,res) => {
    const musicData = req.body
    const storeddata = new musicModel(musicData)
    await storeddata.save()
    res.status(201).send("Music Data Stored")
}

module.exports = {
    musicController
}