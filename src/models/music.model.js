const mongoose = require('mongoose')
const musicSchema = new mongoose.Schema({
    Music : {
        type:String
    },
    Singer : {
        type:String
    }
})
const musicModel = mongoose.model("Music",musicSchema)
module.exports = musicModel