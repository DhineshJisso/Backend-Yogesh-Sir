const movieModel = require('../models/movie.model')

const movieController = async (req,res) => {
    const movieData = req.body
    const storeddata = new movieModel(movieData)
    await storeddata.save()
    res.status(201).send("Movie Data Stored")
}

module.exports = {
    movieController
}