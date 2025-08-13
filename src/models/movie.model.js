const mongoose = require('mongoose')
const movieSchema = new mongoose.Schema({
    Movie : {
        type:String
    },
    Language : {
        type:String
    }
})
const movieModel = mongoose.model("Movie",movieSchema)
module.exports = movieModel